import { Instagram, Mail } from 'lucide-react';
import { BRAND } from '../lib/content';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="dark-surface bg-[#171717] text-[#F3F1ED]">
      <div className="mx-auto max-w-[1360px] px-6 py-16 md:px-12 md:py-20">
        <div className="grid grid-cols-1 gap-12 border-b border-[#2C2C29] pb-14 md:grid-cols-12 md:items-end">
          {/* Brand block with uploaded logo inverted cleanly on obsidian */}
          <div className="space-y-4 md:col-span-6">
            <a href="#home" aria-label="ADNYTE Home" className="inline-block transition-opacity duration-200 hover:opacity-80">
              <picture>
                <source type="image/webp" srcSet={BRAND.logoSrcSet} sizes="64px" />
                <img
                  src={BRAND.logoFallbackSrc}
                  alt="ADNYTE"
                  width={256}
                  height={256}
                  loading="lazy"
                  decoding="async"
                  className="h-12 w-auto invert mix-blend-screen md:h-14"
                />
              </picture>
            </a>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#AAA8A2]">
              {BRAND.positioning}
            </p>
            <p className="font-editorial max-w-md text-2xl leading-[1.3] text-[#F3F1ED]">
              Creating digital experiences that move businesses forward.
            </p>
          </div>

          {/* Navigation & channels */}
          <div className="flex flex-col gap-8 sm:flex-row sm:justify-between md:col-span-6 md:justify-end md:gap-16">
            <nav aria-label="Footer navigation" className="flex flex-col gap-3">
              <span className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#AAA8A2]">
                Navigation
              </span>
              {FOOTER_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="nav-underline w-fit text-sm text-[#DDDAD3] transition-colors hover:text-[#FFFFFF]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-col gap-3">
              <span className="mb-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#AAA8A2]">
                Connect
              </span>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="nav-underline inline-flex w-fit items-center gap-2 text-sm text-[#DDDAD3] transition-colors hover:text-[#FFFFFF]"
              >
                <Instagram className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{BRAND.instagramHandle}</span>
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                className="nav-underline inline-flex w-fit items-center gap-2 text-sm text-[#DDDAD3] transition-colors hover:text-[#FFFFFF]"
              >
                <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>{BRAND.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-7 text-[11px] text-[#AAA8A2] sm:flex-row sm:items-center">
          <p>© {year} ADNYTE. All rights reserved.</p>
          <p>{BRAND.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
