import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Instagram, Menu, X } from 'lucide-react';
import { BRAND } from '../lib/content';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ['home', 'services', 'work', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      e.preventDefault();
      setMobileOpen(false);
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <motion.header
        initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'border-b border-[#D9D6CF] bg-[#F3F1ED]/95 backdrop-blur-sm'
            : 'border-b border-transparent bg-[#F3F1ED]/85 backdrop-blur-[2px]'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between gap-8 px-6 md:h-[88px] md:px-12">
          {/* Zone 1: Uploaded ADNYTE wordmark */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            aria-label="ADNYTE Home"
            className="flex shrink-0 items-center whitespace-nowrap transition-opacity duration-200 hover:opacity-75 focus-visible:outline-offset-4"
          >
            <picture className="flex items-center">
              <source type="image/webp" srcSet={BRAND.logoSrcSet} sizes="64px" />
              <img
                src={BRAND.logoFallbackSrc}
                alt="ADNYTE"
                width={256}
                height={256}
                fetchPriority="high"
                decoding="sync"
                className="h-12 w-auto object-contain mix-blend-multiply md:h-[60px]"
              />
            </picture>
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  data-active={isActive ? 'true' : 'false'}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`nav-underline shrink-0 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                    isActive ? 'text-[#171717]' : 'text-[#5D5B56] hover:text-[#171717]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Instagram action + mobile drawer trigger */}
          <div className="flex shrink-0 items-center gap-4">
            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit ADNYTE on Instagram"
              className="inline-flex h-10 w-10 items-center justify-center text-[#171717] transition-opacity duration-200 hover:opacity-60"
            >
              <Instagram className="h-[18px] w-[18px]" strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center text-[#171717] md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile full-height editorial drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#F3F1ED] px-6 pb-10 pt-28 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col border-t border-[#D9D6CF]">
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.35,
                    delay: shouldReduceMotion ? 0 : index * 0.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="flex items-baseline justify-between border-b border-[#D9D6CF] py-5 text-2xl font-light tracking-tight text-[#171717]"
                >
                  <span>{link.label}</span>
                  <span className="text-[11px] font-normal uppercase tracking-[0.2em] text-[#5D5B56] tabular-nums">
                    0{index + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#D9D6CF] pt-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#5D5B56]">
                {BRAND.positioning}
              </p>
              <div className="flex flex-col gap-2 text-sm text-[#171717]">
                <a href={`mailto:${BRAND.email}`} className="w-fit underline underline-offset-4">
                  {BRAND.email}
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-fit items-center gap-2 text-[#171717]"
                >
                  <Instagram className="h-4 w-4" strokeWidth={1.5} />
                  <span>Instagram {BRAND.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
