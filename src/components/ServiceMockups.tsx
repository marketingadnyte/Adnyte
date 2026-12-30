import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Instagram, MessageCircle, Globe, FileSpreadsheet, Smartphone } from 'lucide-react';
import { MEDIA } from '../lib/media';
import { QrCodeMark } from './QrCodeMark';

const CREATIVE_TILES = [
  {
    src: '/images/restaurant-480.webp',
    fallbackSrc: MEDIA.restaurant.fallbackSrc,
    blurDataUrl: MEDIA.restaurant.blurDataUrl,
    alt: 'Restaurant editorial visual post preview',
  },
  {
    src: '/images/identity-480.webp',
    fallbackSrc: MEDIA.identity.fallbackSrc,
    blurDataUrl: MEDIA.identity.blurDataUrl,
    alt: 'Identity stationery post preview',
  },
  {
    src: '/images/realestate-480.webp',
    fallbackSrc: MEDIA.realestate.fallbackSrc,
    blurDataUrl: MEDIA.realestate.blurDataUrl,
    alt: 'Architectural residence post preview',
  },
  {
    src: '/images/campaign-480.webp',
    fallbackSrc: MEDIA.campaign.fallbackSrc,
    blurDataUrl: MEDIA.campaign.blurDataUrl,
    alt: 'Campaign print study post preview',
  },
  {
    src: '/images/education-480.webp',
    fallbackSrc: MEDIA.education.fallbackSrc,
    blurDataUrl: MEDIA.education.blurDataUrl,
    alt: 'Editorial monograph post preview',
  },
  {
    src: '/images/hero-640.webp',
    fallbackSrc: MEDIA.hero.fallbackSrc,
    blurDataUrl: MEDIA.hero.blurDataUrl,
    alt: 'Minimal studio corridor post preview',
  },
];

function ThumbTile({
  src,
  fallbackSrc,
  blurDataUrl,
  alt,
  index,
}: {
  src: string;
  fallbackSrc: string;
  blurDataUrl: string;
  alt: string;
  index: number;
}) {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [useFallback, setUseFallback] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src, useFallback]);

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: shouldReduceMotion ? 0 : index * 0.055,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative aspect-square overflow-hidden bg-[#E8E5DF]"
    >
      <img
        src={blurDataUrl}
        alt=""
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-md transition-opacity duration-500 ${
          loaded ? 'opacity-0' : 'opacity-100'
        }`}
      />
      <img
        ref={imgRef}
        src={useFallback ? fallbackSrc : src}
        alt={alt}
        width={480}
        height={358}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (!useFallback) {
            setUseFallback(true);
            setLoaded(false);
          }
        }}
        className={`relative h-full w-full object-cover transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
          loaded || shouldReduceMotion ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </motion.div>
  );
}

export function CreativeFlowMockup() {
  return (
    <div className="border border-[#D9D6CF] bg-[#FFFFFF] p-5 sm:p-7">
      <div className="mb-5 flex items-center justify-between border-b border-[#E5E2DC] pb-3.5 text-[11px] uppercase tracking-[0.18em] text-[#5D5B56]">
        <span className="text-[#171717]">Curated Feed System</span>
        <span>Monochrome Direction</span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {CREATIVE_TILES.map((tile, idx) => (
          <ThumbTile key={tile.src} {...tile} index={idx} />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#E5E2DC] pt-3.5 text-[11px] text-[#5D5B56]">
        <span>Visual calendar · Cohesive templates</span>
        <span className="tabular-nums text-[#171717]">08 / 12 / 20 monthly</span>
      </div>
    </div>
  );
}

export function BrandHubMockup() {
  return (
    <div className="grid grid-cols-1 items-center gap-6 border border-[#D9D6CF] bg-[#FFFFFF] p-6 sm:grid-cols-12 sm:p-8">
      {/* Minimal mobile hub frame */}
      <div className="mx-auto w-full max-w-[260px] border border-[#171717] bg-[#F3F1ED] p-5 sm:col-span-7 sm:mx-0">
        <div className="border-b border-[#D9D6CF] pb-4 text-center">
          <p className="font-editorial text-2xl tracking-wide text-[#171717]">Maison Verre</p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#5D5B56]">
            Sample Digital Hub
          </p>
        </div>

        <div className="mt-4 divide-y divide-[#D9D6CF] border-y border-[#D9D6CF]">
          <div className="flex items-center justify-between py-3 text-xs text-[#171717]">
            <span className="flex items-center gap-2.5">
              <MessageCircle className="h-3.5 w-3.5 text-[#5D5B56]" strokeWidth={1.5} />
              <span>WhatsApp Enquiry</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5D5B56]" strokeWidth={1.5} />
          </div>
          <div className="flex items-center justify-between py-3 text-xs text-[#171717]">
            <span className="flex items-center gap-2.5">
              <Instagram className="h-3.5 w-3.5 text-[#5D5B56]" strokeWidth={1.5} />
              <span>Instagram Profile</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5D5B56]" strokeWidth={1.5} />
          </div>
          <div className="flex items-center justify-between py-3 text-xs text-[#171717]">
            <span className="flex items-center gap-2.5">
              <Globe className="h-3.5 w-3.5 text-[#5D5B56]" strokeWidth={1.5} />
              <span>Services & Details</span>
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5D5B56]" strokeWidth={1.5} />
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] uppercase tracking-[0.18em] text-[#5D5B56]">
          Open Daily · Direct Access
        </p>
      </div>

      {/* Custom QR standee preview */}
      <div className="flex flex-col items-center justify-center gap-4 border-t border-[#E5E2DC] pt-6 text-center sm:col-span-5 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
        <div className="border border-[#D9D6CF] bg-[#FFFFFF] p-3">
          <QrCodeMark size={92} />
        </div>
        <div className="space-y-1">
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]">
            Custom QR Code
          </p>
          <p className="max-w-[160px] text-xs leading-relaxed text-[#5D5B56]">
            Printed for counters, menus, cards, and packaging.
          </p>
        </div>
      </div>
    </div>
  );
}

export function LeadFlowMockup() {
  const steps = [
    { label: '01. Scan QR', detail: 'Instant mobile access', icon: Smartphone },
    { label: '02. Enquiry Form', detail: 'Structured details', icon: ArrowUpRight },
    { label: '03. Google Sheets', detail: 'Organised records', icon: FileSpreadsheet },
  ];

  const sampleRows = [
    { ref: 'Sample 01', enquiry: 'Menu & event booking', status: 'Logged' },
    { ref: 'Sample 02', enquiry: 'Private site viewing', status: 'Logged' },
    { ref: 'Sample 03', enquiry: 'Programme registration', status: 'Logged' },
  ];

  return (
    <div className="border border-[#D9D6CF] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="mb-5 flex items-center justify-between border-b border-[#E5E2DC] pb-3.5 text-[11px] uppercase tracking-[0.18em] text-[#5D5B56]">
        <span className="text-[#171717]">Enquiry Workflow</span>
        <span>Illustrative Preview</span>
      </div>

      {/* Linear workflow progression */}
      <div className="grid grid-cols-1 gap-4 border-b border-[#E5E2DC] pb-6 sm:grid-cols-3">
        {steps.map(({ label, detail, icon: Icon }) => (
          <div key={label} className="space-y-1.5 border border-[#E5E2DC] bg-[#F3F1ED] p-3.5">
            <Icon className="h-4 w-4 text-[#171717]" strokeWidth={1.5} />
            <p className="text-xs font-medium text-[#171717]">{label}</p>
            <p className="text-[11px] text-[#5D5B56]">{detail}</p>
          </div>
        ))}
      </div>

      {/* Minimalist Google Sheets record preview + QR */}
      <div className="mt-6 grid grid-cols-1 items-center gap-6 sm:grid-cols-12">
        <div className="sm:col-span-8">
          <div className="grid grid-cols-12 border-b border-[#D9D6CF] pb-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#5D5B56]">
            <span className="col-span-4">Entry</span>
            <span className="col-span-5">Enquiry</span>
            <span className="col-span-3 text-right">Sheet</span>
          </div>
          <div className="divide-y divide-[#ECEAE5]">
            {sampleRows.map((row) => (
              <div
                key={row.ref}
                className="grid grid-cols-12 items-center py-2.5 text-xs text-[#171717]"
              >
                <span className="col-span-4 tabular-nums text-[#5D5B56]">{row.ref}</span>
                <span className="col-span-5 truncate pr-2">{row.enquiry}</span>
                <span className="col-span-3 text-right text-[11px] text-[#171717]">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-2 border-t border-[#E5E2DC] pt-4 sm:col-span-4 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
          <div className="border border-[#D9D6CF] bg-[#FFFFFF] p-2">
            <QrCodeMark size={64} />
          </div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#5D5B56]">
            Direct Intake QR
          </span>
        </div>
      </div>
    </div>
  );
}
