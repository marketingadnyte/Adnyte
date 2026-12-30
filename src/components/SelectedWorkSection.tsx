import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram, X } from 'lucide-react';
import {
  BRAND,
  SELECTED_CREATIONS,
  WORK_CATEGORIES,
  type WorkCategory,
  type WorkCreation,
} from '../lib/content';
import { EditorialImage } from './EditorialImage';
import { MagneticButton } from './MagneticButton';

export function SelectedWorkSection() {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredItems: WorkCreation[] =
    activeCategory === 'All'
      ? SELECTED_CREATIONS
      : SELECTED_CREATIONS.filter((item) => item.category === activeCategory);

  const selectedItem = selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedIndex, filteredItems.length]);

  const handleCategoryChange = (cat: WorkCategory) => {
    setActiveCategory(cat);
    setSelectedIndex(null);
  };

  return (
    <section id="work" className="bg-[#F3F1ED] py-24 md:py-32">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Section header + quiet text filter bar */}
        <div className="mb-12 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]">
              Selected Work
            </p>
            <h2 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#171717]">
              Selected <span className="font-editorial text-[1.12em] italic">creations.</span>
            </h2>
            <p className="text-[15px] text-[#5D5B56]">A glimpse into what we create.</p>
          </motion.div>

          {/* Interactive category filter buttons */}
          <div
            role="tablist"
            aria-label="Filter creative work by category"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[#D9D6CF] pb-2"
          >
            {WORK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category)}
                  className={`relative shrink-0 whitespace-nowrap pb-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[#171717]' : 'text-[#5D5B56] hover:text-[#171717]'
                  }`}
                >
                  {category}
                  {isActive && (
                    <motion.span
                      layoutId="workFilterLine"
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-[9px] h-[1.5px] bg-[#171717]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean non-overlapping responsive editorial grid */}
        {activeCategory === 'All' ? (
          <div className="space-y-14 md:space-y-16">
            {/* Top row: 2 balanced equal-width featured cards */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
              {filteredItems.slice(0, 2).map((item, idx) => (
                <motion.figure
                  key={item.id}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.65,
                    delay: shouldReduceMotion ? 0 : idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex h-full min-w-0 flex-col"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    className="flex h-full w-full flex-col text-left focus-visible:outline-offset-4"
                    aria-label={`View ${item.title} in fullscreen`}
                  >
                    <EditorialImage
                      src={item.src}
                      srcSet={item.srcSet}
                      sizes="(max-width: 767px) 100vw, 50vw"
                      fallbackSrc={item.fallbackSrc}
                      blurDataUrl={item.blurDataUrl}
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      aspectClass="aspect-[4/3] md:aspect-[16/10]"
                      className="w-full"
                      revealDelay={idx * 0.05}
                    />
                    <figcaption className="mt-5 flex flex-1 flex-col border-t border-[#D9D6CF] pt-4">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="min-w-0 flex-1 text-[16px] font-medium leading-[1.35] tracking-[-0.01em] text-[#171717] [text-wrap:balance]">
                          {item.title}
                        </h3>
                        <ArrowUpRight
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#5D5B56] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                          strokeWidth={1.5}
                        />
                      </div>
                      <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5D5B56]">
                        {item.category}
                        <span className="mx-2 text-[#AAA8A2]" aria-hidden="true">·</span>
                        {item.format}
                      </p>
                      <p className="mt-3 max-w-[46ch] text-[13.5px] leading-[1.65] text-[#5D5B56]">
                        {item.description}
                      </p>
                    </figcaption>
                  </button>
                </motion.figure>
              ))}
            </div>

            {/* Bottom row: 3 equal-width balanced project cards on desktop, 2-col on tablet, stacked on mobile */}
            <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.slice(2).map((item, offsetIdx) => {
                const actualIndex = offsetIdx + 2;
                return (
                  <motion.figure
                    key={item.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.65,
                      delay: shouldReduceMotion ? 0 : offsetIdx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex h-full min-w-0 flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIndex(actualIndex)}
                      className="flex h-full w-full flex-col text-left focus-visible:outline-offset-4"
                      aria-label={`View ${item.title} in fullscreen`}
                    >
                      <EditorialImage
                        src={item.src}
                        srcSet={item.srcSet}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        fallbackSrc={item.fallbackSrc}
                        blurDataUrl={item.blurDataUrl}
                        width={item.width}
                        height={item.height}
                        alt={item.alt}
                        aspectClass="aspect-[4/3]"
                        className="w-full"
                        revealDelay={offsetIdx * 0.05}
                      />
                      <figcaption className="mt-5 flex flex-1 flex-col border-t border-[#D9D6CF] pt-4">
                        <div className="flex items-start justify-between gap-4">
                          <h3 className="min-w-0 flex-1 text-[16px] font-medium leading-[1.35] tracking-[-0.01em] text-[#171717] [text-wrap:balance]">
                            {item.title}
                          </h3>
                          <ArrowUpRight
                            aria-hidden="true"
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#5D5B56] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                            strokeWidth={1.5}
                          />
                        </div>
                        <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5D5B56]">
                          {item.category}
                          <span className="mx-2 text-[#AAA8A2]" aria-hidden="true">·</span>
                          {item.format}
                        </p>
                        <p className="mt-3 max-w-[40ch] text-[13.5px] leading-[1.65] text-[#5D5B56]">
                          {item.description}
                        </p>
                      </figcaption>
                    </button>
                  </motion.figure>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2">
            {filteredItems.map((item, idx) => (
              <motion.figure
                key={`${activeCategory}-${item.id}`}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group flex h-full min-w-0 flex-col"
              >
                <button
                  type="button"
                  onClick={() => setSelectedIndex(idx)}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-offset-4"
                  aria-label={`View ${item.title} in fullscreen`}
                >
                  <EditorialImage
                    src={item.src}
                    srcSet={item.srcSet}
                    sizes="(max-width: 767px) 100vw, 50vw"
                    fallbackSrc={item.fallbackSrc}
                    blurDataUrl={item.blurDataUrl}
                    width={item.width}
                    height={item.height}
                    alt={item.alt}
                    aspectClass="aspect-[4/3]"
                    className="w-full"
                    revealDelay={0}
                  />
                  <figcaption className="mt-5 flex flex-1 flex-col border-t border-[#D9D6CF] pt-4">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="min-w-0 flex-1 text-[16px] font-medium leading-[1.35] tracking-[-0.01em] text-[#171717] [text-wrap:balance]">
                        {item.title}
                      </h3>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#5D5B56] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5D5B56]">
                      {item.category}
                      <span className="mx-2 text-[#AAA8A2]" aria-hidden="true">·</span>
                      {item.format}
                    </p>
                    <p className="mt-3 max-w-[46ch] text-[13.5px] leading-[1.65] text-[#5D5B56]">
                      {item.description}
                    </p>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>
        )}

        {/* Seamless Instagram editorial extension */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mt-20 grid grid-cols-1 items-center gap-8 border-y border-[#D9D6CF] bg-[#FFFFFF] px-7 py-12 md:mt-24 md:grid-cols-12 md:px-12 md:py-16"
        >
          <div className="space-y-3 md:col-span-7">
            <div className="flex items-center gap-2.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D5B56]">
              <Instagram className="h-3.5 w-3.5 text-[#171717]" strokeWidth={1.5} />
              <span>Instagram</span>
              <span aria-hidden="true">·</span>
              <span>{BRAND.instagramHandle}</span>
            </div>
            <h3 className="text-[clamp(1.65rem,2.6vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.015em] text-[#171717]">
              Creativity worth{' '}
              <span className="font-editorial text-[1.12em] italic">exploring.</span>
            </h3>
            <p className="max-w-[46ch] text-[15px] leading-[1.65] text-[#5D5B56]">
              Discover our latest designs, creative concepts and visual experiments.
            </p>
          </div>

          <div className="flex md:col-span-5 md:justify-end">
            <MagneticButton>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-3 whitespace-nowrap bg-[#171717] px-7 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F3F1ED] transition-colors duration-200 hover:bg-[#2F2F2C]"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
                <span>Explore Our Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen lightbox viewer */}
      <AnimatePresence>
        {selectedItem && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="dark-surface fixed inset-0 z-[60] flex items-center justify-center bg-[#171717]/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
          >
            <motion.div
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-col gap-6"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#AAA8A2]">
                <span className="tabular-nums">
                  {String(selectedIndex + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                  <span className="mx-2" aria-hidden="true">·</span>
                  {selectedItem.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close preview"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#2C2C29] text-[#F3F1ED] transition-colors hover:border-[#F3F1ED]"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="max-h-[68vh] w-full overflow-hidden bg-[#222220]">
                <img
                  src={selectedItem.lightboxSrc}
                  srcSet={selectedItem.srcSet}
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  width={selectedItem.width}
                  height={selectedItem.height}
                  alt={selectedItem.alt}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="mx-auto max-h-[68vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-4 border-t border-[#2C2C29] pt-4 sm:flex-row sm:items-end">
                <div className="space-y-1">
                  <h3 className="text-lg font-normal text-[#F3F1ED]">{selectedItem.title}</h3>
                  <p className="max-w-xl text-sm text-[#C8C5BE]">{selectedItem.description}</p>
                </div>

                {filteredItems.length > 1 && (
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex(
                          (selectedIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label="Previous creation"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#2C2C29] text-[#F3F1ED] transition-colors hover:border-[#F3F1ED]"
                    >
                      <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedIndex((selectedIndex + 1) % filteredItems.length)
                      }
                      aria-label="Next creation"
                      className="inline-flex h-10 w-10 items-center justify-center border border-[#2C2C29] text-[#F3F1ED] transition-colors hover:border-[#F3F1ED]"
                    >
                      <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
