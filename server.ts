import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import dotenv from 'dotenv';
import express, { type Request, type Response, type NextFunction } from 'express';
import { z } from 'zod';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';
const DATA_DIR = path.resolve(__dirname, 'data');
const ENQUIRIES_FILE = path.resolve(DATA_DIR, 'enquiries.json');

// Ensure resolved file stays strictly inside DATA_DIR
if (!ENQUIRIES_FILE.startsWith(DATA_DIR + path.sep)) {
  throw new Error('Invalid enquiries storage path configuration.');
}

const ALLOWED_SERVICES = [
  'CreativeFlow',
  'BrandHub',
  'LeadFlow',
  'Multiple services',
  'Not sure yet',
] as const;

const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name.')
    .max(120, 'Name must be under 120 characters.'),
  businessName: z
    .string()
    .trim()
    .min(1, 'Please enter your business or brand name.')
    .max(140, 'Business name must be under 140 characters.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.')
    .max(180, 'Email must be under 180 characters.'),
  service: z.enum(ALLOWED_SERVICES, {
    error: 'Please select a service.',
  }),
  requirements: z
    .string()
    .trim()
    .min(10, 'Please share a brief overview of your project (at least 10 characters).')
    .max(2500, 'Project requirements must be under 2,500 characters.'),
  selectedPackage: z
    .string()
    .trim()
    .max(80)
    .optional(),
  website: z.string().max(200).optional(), // honeypot field
});

interface StoredEnquiry {
  referenceId: string;
  createdAt: string;
  fullName: string;
  businessName: string;
  email: string;
  service: (typeof ALLOWED_SERVICES)[number];
  selectedPackage?: string;
  requirements: string;
  sheetsSynced: boolean;
}

// Simple in-memory sliding-window rate limiter per IP (max 8 submissions per 15 min)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 8;
const rateBuckets = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const existing = rateBuckets.get(ip) ?? [];
  const recent = existing.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateBuckets.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(ip, recent);
  return false;
}

// Periodic cleanup of stale rate-limit buckets
setInterval(() => {
  const now = Date.now();
  for (const [ip, timestamps] of rateBuckets.entries()) {
    const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
    if (recent.length === 0) {
      rateBuckets.delete(ip);
    } else {
      rateBuckets.set(ip, recent);
    }
  }
}, 5 * 60 * 1000).unref();

function makeReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `ADN-${datePart}-${randomPart}`;
}

function appendEnquiryToStore(record: StoredEnquiry): void {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  let records: StoredEnquiry[] = [];
  if (fs.existsSync(ENQUIRIES_FILE)) {
    const raw = fs.readFileSync(ENQUIRIES_FILE, 'utf8');
    if (raw.trim().length > 0) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        records = parsed;
      }
    }
  }
  records.push(record);
  const tempPath = path.resolve(DATA_DIR, `.enquiries.${crypto.randomBytes(4).toString('hex')}.tmp`);
  if (!tempPath.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid temporary storage path.');
  }
  fs.writeFileSync(tempPath, JSON.stringify(records, null, 2), { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(tempPath, ENQUIRIES_FILE);
}

const ALLOWED_SHEETS_HOSTS = new Set([
  'script.google.com',
  'script.googleusercontent.com',
]);

async function forwardToGoogleSheets(record: StoredEnquiry): Promise<boolean> {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return false;
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(webhookUrl);
  } catch {
    return false;
  }

  if (parsedUrl.protocol !== 'https:' || !ALLOWED_SHEETS_HOSTS.has(parsedUrl.hostname.toLowerCase())) {
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const response = await fetch(parsedUrl.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        referenceId: record.referenceId,
        createdAt: record.createdAt,
        fullName: record.fullName,
        businessName: record.businessName,
        email: record.email,
        service: record.service,
        selectedPackage: record.selectedPackage ?? '',
        requirements: record.requirements,
        source: 'ADNYTE Website',
      }),
      signal: controller.signal,
    });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/enquiries', async (req: Request, res: Response) => {
    const clientIp = req.ip || req.socket.remoteAddress || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        error: 'Too many enquiries submitted recently. Please wait a few minutes or email marketing.adnyte@gmail.com directly.',
      });
      return;
    }

    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? 'form');
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      res.status(400).json({
        ok: false,
        error: 'Please review the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    // Honeypot check: silently ignore automated bot submissions
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      res.status(200).json({
        ok: true,
        referenceId: makeReferenceId(),
        createdAt: new Date().toISOString(),
        sheetsSynced: false,
      });
      return;
    }

    const record: StoredEnquiry = {
      referenceId: makeReferenceId(),
      createdAt: new Date().toISOString(),
      fullName: parsed.data.fullName,
      businessName: parsed.data.businessName,
      email: parsed.data.email,
      service: parsed.data.service,
      ...(parsed.data.selectedPackage ? { selectedPackage: parsed.data.selectedPackage } : {}),
      requirements: parsed.data.requirements,
      sheetsSynced: false,
    };

    try {
      record.sheetsSynced = await forwardToGoogleSheets(record);
      appendEnquiryToStore(record);
    } catch (error) {
      console.error('Failed to persist enquiry:', error instanceof Error ? error.message : 'Unknown error');
      res.status(500).json({
        ok: false,
        error: 'We could not save your enquiry right now. Please try again or email marketing.adnyte@gmail.com directly.',
      });
      return;
    }

    res.status(201).json({
      ok: true,
      referenceId: record.referenceId,
      createdAt: record.createdAt,
      sheetsSynced: record.sheetsSynced,
    });
  });

  // Return clean 404 JSON for unknown API routes
  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'Endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '7d', index: false }));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ADNYTE server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup failed:', err);
  process.exit(1);
});
