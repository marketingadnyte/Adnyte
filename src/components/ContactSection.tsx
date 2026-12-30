import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Instagram, Loader2, Mail } from 'lucide-react';
import { BRAND, SERVICE_OPTIONS } from '../data/content';
import { MagneticButton } from './MagneticButton';

interface ContactSectionProps {
  preselectedService: string;
  preselectedPackage: string;
}

interface FormState {
  fullName: string;
  businessName: string;
  email: string;
  service: string;
  requirements: string;
  website: string; // honeypot
}

interface SubmissionSuccess {
  referenceId: string;
  createdAt: string;
  sheetsSynced: boolean;
}

export function ContactSection({
  preselectedService,
  preselectedPackage,
}: ContactSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const [form, setForm] = useState<FormState>({
    fullName: '',
    businessName: '',
    email: '',
    service: preselectedService || 'Not sure yet',
    requirements: preselectedPackage
      ? `Interested in the ${preselectedPackage} package.`
      : '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (!preselectedService) return;
    setSubmitted(null);
    setFieldErrors({});
    setFormError(null);
    setForm((prev) => ({
      ...prev,
      service: preselectedService,
      requirements: preselectedPackage
        ? `Interested in ${preselectedService} (${preselectedPackage}).\n`
        : prev.requirements,
    }));
  }, [preselectedService, preselectedPackage]);

  const validateClient = (data: FormState): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Please enter your full name.';
    }
    if (data.businessName.trim().length < 1) {
      errors.businessName = 'Please enter your business or brand name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(data.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!SERVICE_OPTIONS.includes(data.service as (typeof SERVICE_OPTIONS)[number])) {
      errors.service = 'Please select a service.';
    }
    if (data.requirements.trim().length < 10) {
      errors.requirements = 'Please share a short summary of your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError(null);
    const errors = validateClient(form);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          businessName: form.businessName.trim(),
          email: form.email.trim(),
          service: form.service,
          requirements: form.requirements.trim(),
          ...(preselectedPackage ? { selectedPackage: preselectedPackage } : {}),
          website: form.website,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === 'object') {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data?.error ||
            'Unable to submit your enquiry right now. Please try again or email us directly.'
        );
        return;
      }

      setSubmitted({
        referenceId: data.referenceId,
        createdAt: data.createdAt,
        sheetsSynced: Boolean(data.sheetsSynced),
      });
      setForm({
        fullName: '',
        businessName: '',
        email: '',
        service: 'Not sure yet',
        requirements: '',
        website: '',
      });
    } catch {
      setFormError(
        'Connection interrupted while saving your enquiry. Please try again or email marketing.adnyte@gmail.com directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  return (
    <section id="contact" className="border-t border-[#D9D6CF] bg-[#F3F1ED] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial intro & contact channels */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-12 lg:col-span-5"
          >
            <div className="space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]">
                Contact
              </p>
              <h2 className="text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#171717]">
                Have something{' '}
                <span className="font-editorial text-[1.12em] italic">in mind?</span>
              </h2>
              <p className="max-w-[38ch] text-[15px] leading-[1.7] text-[#5D5B56]">
                Let&apos;s create something meaningful for your business.
              </p>
            </div>

            <div className="divide-y divide-[#D9D6CF] border-y border-[#D9D6CF]">
              <a
                href={`mailto:${BRAND.email}`}
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#171717]"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#5D5B56]">
                    Email
                  </span>
                  <span className="flex items-center gap-2.5 text-sm text-[#171717]">
                    <Mail className="h-4 w-4 text-[#5D5B56]" strokeWidth={1.5} />
                    <span>{BRAND.email}</span>
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#5D5B56] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                  strokeWidth={1.5}
                />
              </a>

              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between py-5 transition-colors hover:text-[#171717]"
              >
                <div className="space-y-1">
                  <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#5D5B56]">
                    Instagram
                  </span>
                  <span className="flex items-center gap-2.5 text-sm text-[#171717]">
                    <Instagram className="h-4 w-4 text-[#5D5B56]" strokeWidth={1.5} />
                    <span>{BRAND.instagramHandle}</span>
                  </span>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#5D5B56] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </motion.div>

          {/* Right functional enquiry form */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: shouldReduceMotion ? 0 : 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="border border-[#D9D6CF] bg-[#FFFFFF] p-7 sm:p-10 lg:col-span-7"
          >
            {submitted ? (
              <div className="flex min-h-[380px] flex-col justify-between gap-8">
                <div className="space-y-5">
                  <div className="flex items-center gap-2.5 text-[#171717]">
                    <CheckCircle2 className="h-5 w-5" strokeWidth={1.5} />
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em]">
                      Enquiry Recorded
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl leading-tight text-[#171717]">
                    Thank you for reaching out.
                  </h3>

                  <p className="max-w-[46ch] text-[15px] leading-[1.7] text-[#5D5B56]">
                    Your project enquiry has been saved securely
                    {submitted.sheetsSynced ? ' and forwarded to our Google Sheets log' : ''}. Keep
                    your reference ID below if you follow up via email.
                  </p>

                  <div className="inline-flex flex-col gap-1 border-y border-[#D9D6CF] py-3.5 pr-8">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-[#5D5B56]">
                      Reference ID
                    </span>
                    <span className="text-base font-medium tabular-nums tracking-wide text-[#171717]">
                      {submitted.referenceId}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-6 border-t border-[#E5E2DC] pt-6">
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="h-11 border border-[#171717] px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F3F1ED]"
                  >
                    Send Another Enquiry
                  </button>

                  <a
                    href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                      `ADNYTE Enquiry ${submitted.referenceId}`
                    )}`}
                    className="nav-underline text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D5B56] hover:text-[#171717]"
                  >
                    Follow Up by Email
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot hidden from human users */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={(e) => updateField('website', e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="fullName"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D5B56]"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Your name"
                      aria-invalid={Boolean(fieldErrors.fullName)}
                      className="h-11 w-full border-b border-[#CFCBC3] bg-transparent text-[15px] text-[#171717] placeholder:text-[#AAA8A2] transition-colors focus:border-[#171717] focus:outline-none"
                    />
                    {fieldErrors.fullName && (
                      <p className="text-xs text-[#8A2C2C]">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="businessName"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D5B56]"
                    >
                      Business Name
                    </label>
                    <input
                      id="businessName"
                      name="businessName"
                      type="text"
                      required
                      value={form.businessName}
                      onChange={(e) => updateField('businessName', e.target.value)}
                      placeholder="Company or brand"
                      aria-invalid={Boolean(fieldErrors.businessName)}
                      className="h-11 w-full border-b border-[#CFCBC3] bg-transparent text-[15px] text-[#171717] placeholder:text-[#AAA8A2] transition-colors focus:border-[#171717] focus:outline-none"
                    />
                    {fieldErrors.businessName && (
                      <p className="text-xs text-[#8A2C2C]">{fieldErrors.businessName}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div className="space-y-2">
                    <label
                      htmlFor="email"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D5B56]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className="h-11 w-full border-b border-[#CFCBC3] bg-transparent text-[15px] text-[#171717] placeholder:text-[#AAA8A2] transition-colors focus:border-[#171717] focus:outline-none"
                    />
                    {fieldErrors.email && (
                      <p className="text-xs text-[#8A2C2C]">{fieldErrors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="service"
                      className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D5B56]"
                    >
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={form.service}
                      onChange={(e) => updateField('service', e.target.value)}
                      aria-invalid={Boolean(fieldErrors.service)}
                      className="h-11 w-full border-b border-[#CFCBC3] bg-[#FFFFFF] text-[15px] text-[#171717] transition-colors focus:border-[#171717] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {fieldErrors.service && (
                      <p className="text-xs text-[#8A2C2C]">{fieldErrors.service}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="requirements"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#5D5B56]"
                  >
                    Project Requirements
                  </label>
                  <textarea
                    id="requirements"
                    name="requirements"
                    rows={4}
                    required
                    value={form.requirements}
                    onChange={(e) => updateField('requirements', e.target.value)}
                    placeholder="Tell us about your brand, timeline, and what you would like to build."
                    aria-invalid={Boolean(fieldErrors.requirements)}
                    className="w-full resize-none border-b border-[#CFCBC3] bg-transparent py-2 text-[15px] leading-relaxed text-[#171717] placeholder:text-[#AAA8A2] transition-colors focus:border-[#171717] focus:outline-none"
                  />
                  {fieldErrors.requirements && (
                    <p className="text-xs text-[#8A2C2C]">{fieldErrors.requirements}</p>
                  )}
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="border border-[#8A2C2C]/35 bg-[#8A2C2C]/[0.04] px-4 py-3 text-sm text-[#6E2020]"
                  >
                    <p>{formError}</p>
                    <a
                      href={`mailto:${BRAND.email}?subject=${encodeURIComponent(
                        `ADNYTE Project Enquiry — ${form.service}`
                      )}&body=${encodeURIComponent(
                        `Name: ${form.fullName}\nBusiness: ${form.businessName}\nEmail: ${form.email}\n\n${form.requirements}`
                      )}`}
                      className="mt-2 inline-block text-xs font-medium underline underline-offset-4"
                    >
                      Open pre-filled email to {BRAND.email}
                    </a>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3">
                  <MagneticButton>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex h-12 items-center gap-3 whitespace-nowrap bg-[#171717] px-8 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3F1ED] transition-colors duration-200 hover:bg-[#2F2F2C] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.6} />
                          <span>Sending Enquiry</span>
                        </>
                      ) : (
                        <>
                          <span>Start a Project</span>
                          <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
                        </>
                      )}
                    </button>
                  </MagneticButton>

                  <p className="text-xs text-[#5D5B56]">
                    Replies sent to your email address.
                  </p>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
