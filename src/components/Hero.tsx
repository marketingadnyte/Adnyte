import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND, HERO_MEDIA } from '../lib/content';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES = [
  { words: ['Digital', 'presence.'], italic: false },
  { words: ['Thoughtfully', 'created.'], italic: true },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [heroLoaded, setHeroLoaded] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setHeroLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !imgRef.current) return;

    const mm = gsap.matchMedia();

    // Subtle zoom entrance across all devices (compositor-only transform)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgRef.current,
        { scale: 1.08 },
        { scale: 1.0, duration: 1.5, ease: 'power3.out' }
      );

      // Gentle scroll parallax restricted to desktop viewports so mobile stays 60fps
      mm.add('(min-width: 1024px)', () => {
        gsap.to(imgRef.current, {
          yPercent: 9,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [shouldReduceMotion]);

  const handleExploreServices = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('services');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between bg-[#F3F1ED] pt-[72px] md:pt-[88px]"
    >
      {/* Top editorial split grid with architectural monochrome focal image */}
      <div className="mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 items-stretch gap-8 px-6 pb-8 pt-6 sm:gap-10 md:px-12 md:pb-14 md:pt-12 lg:grid-cols-12 lg:gap-12">
        {/* Left typographic column */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
          <div className="space-y-5 sm:space-y-6 md:space-y-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]"
            >
              <span className="text-[#171717]">{BRAND.name}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.positioning}</span>
            </motion.div>

            {/* Word-by-word editorial headline reveal */}
            <h1 className="text-[clamp(2.35rem,4.6vw,4.1rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#171717]">
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span
                  key={lineIdx}
                  className={`block ${
                    line.italic
                      ? 'font-editorial text-[1.08em] font-normal italic tracking-[-0.01em] text-[#171717]'
                      : ''
                  }`}
                >
                  {line.words.map((word, wordIdx) => {
                    const order = lineIdx * 2 + wordIdx;
                    return (
                      <span
                        key={word}
                        className="mr-[0.24em] inline-block overflow-hidden align-bottom pb-[0.06em]"
                      >
                        <motion.span
                          className="inline-block will-change-transform"
                          initial={
                            shouldReduceMotion
                              ? { y: 0, opacity: 1 }
                              : { y: '108%', opacity: 0 }
                          }
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.78,
                            delay: shouldReduceMotion ? 0 : 0.3 + order * 0.09,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                    );
                  })}
                </span>
              ))}
            </h1>

            {/* Subtle editorial rule reveal */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 0.58, ease: [0.16, 1, 0.3, 1] }}
              className="h-px w-14 origin-left bg-[#171717]/40"
            />

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[38ch] text-[15px] leading-[1.7] text-[#5D5B56] md:text-base"
            >
              Creative content, digital experiences and enquiry systems for modern businesses.
            </motion.p>
          </div>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.76, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-5 sm:gap-6 lg:mt-14"
          >
            <MagneticButton>
              <a
                href="#services"
                onClick={handleExploreServices}
                className="group relative inline-flex h-12 items-center gap-3 overflow-hidden whitespace-nowrap bg-[#171717] px-7 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3F1ED] transition-colors duration-300 hover:bg-[#2B2B28] active:scale-[0.98]"
              >
                <span>Explore Services</span>
                <ArrowDownRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={1.6}
                />
              </a>
            </MagneticButton>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-underline group inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]"
            >
              <span>Visit Instagram</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.6}
              />
            </a>
          </motion.div>
        </div>

        {/* Right full-height monochrome architectural photography with responsive WebP + LQIP blur */}
        <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:col-span-7 lg:aspect-auto lg:min-h-[540px]">
          <motion.div
            initial={
              shouldReduceMotion
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(100% 0% 0% 0%)' }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.95,
              delay: 0.14,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="relative h-full w-full overflow-hidden bg-[#DDDAD3]"
          >
            {/* Instant inline monochrome blur preview while crisp WebP loads */}
            <img
              src={HERO_MEDIA.blurDataUrl}
              alt=""
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-lg transition-opacity duration-500 ${
                heroLoaded ? 'opacity-0' : 'opacity-100'
              }`}
            />

            <picture className="block h-full w-full">
              <source
                type="image/webp"
                srcSet={HERO_MEDIA.srcSet}
                sizes="(max-width: 1023px) 100vw, 58vw"
              />
              <img
                ref={imgRef}
                src={HERO_MEDIA.fallbackSrc}
                width={HERO_MEDIA.width}
                height={HERO_MEDIA.height}
                alt={HERO_MEDIA.alt}
                loading="eager"
                fetchPriority="high"
                decoding="sync"
                referrerPolicy="no-referrer"
                onLoad={() => setHeroLoaded(true)}
                className={`relative h-full w-full object-cover object-center transition-opacity duration-500 will-change-transform ${
                  heroLoaded || shouldReduceMotion ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </picture>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/22 via-transparent to-transparent"
            />
          </motion.div>
        </div>
      </div>

      {/* Subtle hairline base strip echoing editorial tagline */}
      <div className="mx-auto w-full max-w-[1360px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-2 border-t border-[#D9D6CF] py-5 text-[11px] uppercase tracking-[0.2em] text-[#5D5B56] sm:flex-row sm:items-center">
          <span>{BRAND.tagline}</span>
          <a
            href="#services"
            onClick={handleExploreServices}
            className="group inline-flex w-fit items-center gap-2 text-[#171717] transition-opacity hover:opacity-60"
          >
            <span>Scroll to explore</span>
            <ArrowDownRight
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              strokeWidth={1.5}
            />
          </a>
        </div>
      </div>
    </section>
  );
}
