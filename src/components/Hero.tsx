import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { BRAND, HERO_MEDIA } from '../data/content';
import { MagneticButton } from './MagneticButton';

gsap.registerPlugin(ScrollTrigger);

const HEADLINE_LINES = [
  { words: ['Digital', 'presence.'], italic: false },
  { words: ['Thoughtfully', 'created.'], italic: true },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion || !sectionRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle entrance zoom on hero architectural photography
      gsap.fromTo(
        imgRef.current,
        { scale: 1.09 },
        { scale: 1.0, duration: 1.6, ease: 'power3.out' }
      );

      // Gentle vertical parallax linked to scroll
      gsap.to(imgRef.current, {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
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
      <div className="mx-auto grid w-full max-w-[1360px] flex-1 grid-cols-1 items-stretch gap-10 px-6 pb-10 pt-8 md:px-12 md:pb-14 md:pt-12 lg:grid-cols-12 lg:gap-12">
        {/* Left typographic column */}
        <div className="flex flex-col justify-between lg:col-span-5 lg:py-4">
          <div className="space-y-6 md:space-y-8">
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]"
            >
              <span className="text-[#171717]">{BRAND.name}</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.positioning}</span>
            </motion.div>

            {/* Word-by-word editorial headline reveal */}
            <h1 className="text-[clamp(2.5rem,4.6vw,4.1rem)] font-normal leading-[1.08] tracking-[-0.025em] text-[#171717]">
              {HEADLINE_LINES.map((line, lineIdx) => (
                <span
                  key={lineIdx}
                  className={`block ${
                    line.italic ? 'font-editorial text-[1.08em] font-normal italic tracking-[-0.01em] text-[#171717]' : ''
                  }`}
                >
                  {line.words.map((word, wordIdx) => {
                    const order = lineIdx * 2 + wordIdx;
                    return (
                      <span key={word} className="mr-[0.24em] inline-block overflow-hidden align-bottom pb-[0.06em]">
                        <motion.span
                          className="inline-block"
                          initial={shouldReduceMotion ? { y: 0, opacity: 1 } : { y: '108%', opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{
                            duration: 0.8,
                            delay: shouldReduceMotion ? 0 : 0.35 + order * 0.09,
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

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.72, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[38ch] text-[15px] leading-[1.7] text-[#5D5B56] md:text-base"
            >
              Creative content, digital experiences and enquiry systems for modern businesses.
            </motion.p>
          </div>

          {/* Primary & secondary CTAs */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.88, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 flex flex-wrap items-center gap-6 lg:mt-14"
          >
            <MagneticButton>
              <a
                href="#services"
                onClick={handleExploreServices}
                className="inline-flex h-12 items-center gap-3 whitespace-nowrap bg-[#171717] px-7 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3F1ED] transition-colors duration-200 hover:bg-[#2F2F2C]"
              >
                <span>Explore Services</span>
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>
            </MagneticButton>

            <a
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-underline inline-flex items-center gap-2 whitespace-nowrap py-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717]"
            >
              <span>Visit Instagram</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.6} />
            </a>
          </motion.div>
        </div>

        {/* Right full-height monochrome architectural photography with image masking transition */}
        <div ref={imageWrapRef} className="relative min-h-[340px] sm:min-h-[440px] lg:col-span-7 lg:min-h-[540px]">
          <motion.div
            initial={
              shouldReduceMotion
                ? { clipPath: 'inset(0% 0% 0% 0%)' }
                : { clipPath: 'inset(100% 0% 0% 0%)' }
            }
            animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: shouldReduceMotion ? 0 : 1.05, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative h-full w-full overflow-hidden bg-[#DDDAD3]"
          >
            <img
              ref={imgRef}
              src={HERO_MEDIA.src}
              alt={HERO_MEDIA.alt}
              loading="eager"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center will-change-transform"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/25 via-transparent to-transparent"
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
            className="inline-flex w-fit items-center gap-2 text-[#171717] transition-opacity hover:opacity-60"
          >
            <span>Scroll to explore</span>
            <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
