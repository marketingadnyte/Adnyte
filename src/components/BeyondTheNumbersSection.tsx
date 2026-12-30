import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Instagram, Youtube } from 'lucide-react';
import {
  EXPERIMENT_CHANNELS,
  EXPERIMENT_INSIGHT,
  EXPERIMENT_INSTAGRAM,
} from '../lib/content';

interface AnimatedCounterProps {
  target: number;
  decimals?: number;
  suffix?: string;
  active: boolean;
}

function AnimatedCounter({
  target,
  decimals = 0,
  suffix = '',
  active,
}: AnimatedCounterProps) {
  const shouldReduceMotion = useReducedMotion();
  const [value, setValue] = useState(shouldReduceMotion ? target : 0);

  useEffect(() => {
    if (!active || shouldReduceMotion) {
      if (shouldReduceMotion) setValue(target);
      return;
    }

    const duration = 1250;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, shouldReduceMotion, target]);

  const formatted =
    decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString();

  return (
    <span className="tabular-nums">
      {formatted}
      {suffix}
    </span>
  );
}

export function BeyondTheNumbersSection() {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, amount: 0.2 });
  const shouldReduceMotion = useReducedMotion();

  const cardMotion = (index: number) => ({
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: {
      duration: shouldReduceMotion ? 0 : 0.72,
      delay: shouldReduceMotion ? 0 : index * 0.08,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  });

  return (
    <section
      id="experiments"
      className="border-b border-[#D9D6CF] bg-[#F3F1ED] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end"
        >
          <div className="space-y-4">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]">
              ADNYTE Content Experiments
              <span className="mx-2 text-[#AAA8A2]" aria-hidden="true">·</span>
              Not Client Results
            </p>
            <h2 className="text-[clamp(1.95rem,3.5vw,3rem)] font-normal leading-[1.12] tracking-[-0.02em] text-[#171717]">
              Beyond the{' '}
              <span className="font-editorial text-[1.12em] italic">numbers.</span>
            </h2>
          </div>

          <p className="max-w-[38ch] text-[15px] leading-[1.7] text-[#5D5B56]">
            We create, experiment, publish and understand digital content.
          </p>
        </motion.div>

        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 h-px w-full origin-left bg-[#171717]/20"
        />

        {/* Four-card editorial grid joined by crisp hairline separators */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 border border-[#D9D6CF] bg-[#D9D6CF] gap-px md:grid-cols-2 lg:grid-cols-4"
        >
          {/* Cards 01 & 02 — YouTube Channels */}
          {EXPERIMENT_CHANNELS.map((channel, idx) => (
            <motion.a
              key={channel.number}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${channel.label} (${channel.handle}) in a new tab`}
              {...cardMotion(idx)}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              className="group flex min-h-[320px] flex-col justify-between bg-[#F3F1ED] p-7 transition-colors duration-300 hover:bg-[#FFFFFF] focus-visible:z-10 focus-visible:outline-offset-[-3px] md:p-8"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5D5B56]">
                    <span className="tabular-nums text-[#171717]">{channel.number}</span>
                    <span aria-hidden="true">—</span>
                    <span>{channel.label}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#5D5B56]">
                    <Youtube className="h-3.5 w-3.5 text-[#171717]" strokeWidth={1.5} />
                    <span>{channel.handle}</span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#AAA8A2] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                  strokeWidth={1.5}
                />
              </div>

              <div className="my-10 space-y-1.5">
                <p className="text-[clamp(2.4rem,3.4vw,3.15rem)] font-light leading-none tracking-[-0.03em] text-[#171717]">
                  <AnimatedCounter
                    target={channel.primaryValue}
                    decimals={channel.primaryDecimals}
                    suffix={channel.primarySuffix}
                    active={isInView}
                  />
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#5D5B56]">
                  {channel.primaryLabel}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#D9D6CF] pt-5">
                {channel.secondaryStats.map((stat) => (
                  <div key={stat.label} className="space-y-1">
                    <p className="text-lg font-normal leading-none tracking-[-0.015em] text-[#171717]">
                      <AnimatedCounter target={stat.value} active={isInView} />
                    </p>
                    <p className="text-[11px] text-[#5D5B56]">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.a>
          ))}

          {/* Card 03 — Instagram */}
          <motion.a
            href={EXPERIMENT_INSTAGRAM.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Visit ${EXPERIMENT_INSTAGRAM.label} (${EXPERIMENT_INSTAGRAM.handle}) in a new tab`}
            {...cardMotion(2)}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            className="group flex min-h-[320px] flex-col justify-between bg-[#F3F1ED] p-7 transition-colors duration-300 hover:bg-[#FFFFFF] focus-visible:z-10 focus-visible:outline-offset-[-3px] md:p-8"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#5D5B56]">
                  <span className="tabular-nums text-[#171717]">
                    {EXPERIMENT_INSTAGRAM.number}
                  </span>
                  <span aria-hidden="true">—</span>
                  <span>{EXPERIMENT_INSTAGRAM.label}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#5D5B56]">
                  <Instagram className="h-3.5 w-3.5 text-[#171717]" strokeWidth={1.5} />
                  <span>{EXPERIMENT_INSTAGRAM.handle}</span>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#AAA8A2] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#171717]"
                strokeWidth={1.5}
              />
            </div>

            <div className="my-10 space-y-1.5">
              <p className="text-[clamp(2.25rem,3vw,2.75rem)] font-light leading-none tracking-[-0.03em] text-[#171717]">
                Below{' '}
                <AnimatedCounter target={15} active={isInView} />
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5D5B56]">
                {EXPERIMENT_INSTAGRAM.primaryLabel}
              </p>
            </div>

            <div className="border-t border-[#D9D6CF] pt-5">
              <p className="text-sm font-medium tracking-[-0.01em] text-[#171717]">
                {EXPERIMENT_INSTAGRAM.secondaryNote}
              </p>
              <p className="mt-1 text-[11px] text-[#5D5B56]">Open profile</p>
            </div>
          </motion.a>

          {/* Card 04 — Editorial Insight (Deep black contrast anchor) */}
          <motion.div
            {...cardMotion(3)}
            className="dark-surface flex min-h-[320px] flex-col justify-between bg-[#171717] p-7 text-[#F3F1ED] md:p-8"
          >
            <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[#AAA8A2]">
              <span className="tabular-nums text-[#F3F1ED]">
                {EXPERIMENT_INSIGHT.number}
              </span>
              <span aria-hidden="true">—</span>
              <span>{EXPERIMENT_INSIGHT.label}</span>
            </div>

            <p className="font-editorial my-10 text-[clamp(2rem,2.6vw,2.45rem)] leading-[1.15] text-[#F3F1ED]">
              “{EXPERIMENT_INSIGHT.headline}”
            </p>

            <p className="border-t border-[#2C2C29] pt-5 text-[13.5px] leading-[1.65] text-[#C8C5BE]">
              {EXPERIMENT_INSIGHT.description}
            </p>
          </motion.div>
        </div>

        {/* Quiet disclosure */}
        <p className="mt-5 text-[11px] text-[#5D5B56]">
          Published channels operated by ADNYTE as personal content experiments — shown for
          transparency, not as client performance metrics.
        </p>
      </div>
    </section>
  );
}
