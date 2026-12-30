import { motion, useReducedMotion } from 'framer-motion';
import { PILLARS } from '../data/content';

export function WhyAdnyteSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="border-t border-[#D9D6CF] bg-[#FFFFFF] py-20 md:py-28">
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]">
              Why ADNYTE
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.4rem)] font-normal leading-[1.18] tracking-[-0.02em] text-[#171717]">
              Guided by restraint,{' '}
              <span className="font-editorial text-[1.12em] italic">built for clarity.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 divide-y divide-[#D9D6CF] border-y border-[#D9D6CF] md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.number}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: shouldReduceMotion ? 0 : index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex flex-col justify-between gap-10 py-10 md:px-9 md:py-12 md:first:pl-0 md:last:pr-0"
            >
              <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]">
                <span className="tabular-nums text-[#171717]">{pillar.number}</span>
                <span aria-hidden="true">—</span>
                <span>{pillar.title}</span>
              </div>

              <p className="font-editorial text-2xl leading-[1.35] text-[#171717] md:text-[26px]">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
