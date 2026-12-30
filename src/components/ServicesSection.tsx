import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceId } from '../lib/content';
import { BrandHubMockup, CreativeFlowMockup, LeadFlowMockup } from './ServiceMockups';
import { MagneticButton } from './MagneticButton';

interface ServicesSectionProps {
  onSelectService: (service: ServiceId, packageLabel?: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  const renderMockup = (id: ServiceId) => {
    switch (id) {
      case 'CreativeFlow':
        return <CreativeFlowMockup />;
      case 'BrandHub':
        return <BrandHubMockup />;
      case 'LeadFlow':
        return <LeadFlowMockup />;
    }
  };

  return (
    <section
      id="services"
      className="bg-[#F3F1ED] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        {/* Section header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 max-w-2xl space-y-4 md:mb-24"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#5D5B56]">
            What We Do
          </p>
          <h2 className="text-[clamp(1.9rem,3.4vw,2.9rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#171717]">
            Three ways to move your{' '}
            <span className="font-editorial text-[1.12em] italic">business forward.</span>
          </h2>
        </motion.div>

        {/* Alternating editorial service bands separated by crisp hairlines */}
        <div className="divide-y divide-[#D9D6CF] border-y border-[#D9D6CF]">
          {SERVICES.map((service, index) => {
            const reversed = index % 2 === 1;
            return (
              <motion.article
                key={service.id}
                initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 items-center gap-10 py-16 md:py-24 lg:grid-cols-12 lg:gap-16"
              >
                {/* Text column */}
                <div
                  className={`flex flex-col justify-between lg:col-span-5 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="space-y-6">
                    <div className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D5B56]">
                      <span className="tabular-nums text-[#171717]">Service {service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.title}</span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="text-2xl font-normal tracking-[-0.015em] text-[#171717] transition-opacity duration-200 hover:opacity-80 md:text-[30px]">
                        {service.title}
                      </h3>
                      <p className="font-editorial text-xl italic text-[#5D5B56]">
                        {service.subtitle}
                      </p>
                    </div>

                    <p className="max-w-[44ch] text-[15px] leading-[1.7] text-[#5D5B56]">
                      {service.description}
                    </p>

                    {service.highlight && (
                      <p className="border-t border-[#D9D6CF] pt-4 text-sm font-medium tracking-tight text-[#171717]">
                        “{service.highlight}”
                      </p>
                    )}

                    {/* Clean typographic feature list */}
                    <ul className="grid grid-cols-1 gap-x-6 gap-y-2 pt-1 text-[13.5px] text-[#171717] sm:grid-cols-2">
                      {service.features.map((feature) => (
                        <li key={feature} className="flex items-baseline gap-2">
                          <span aria-hidden="true" className="text-[#AAA8A2]">—</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Pricing ledger */}
                    {service.packages ? (
                      <div className="border-t border-[#D9D6CF] pt-5">
                        <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D5B56]">
                          Monthly Packages
                        </p>
                        <div className="divide-y divide-[#E2DFD8] border-b border-[#E2DFD8]">
                          {service.packages.map((pkg) => (
                            <button
                              key={pkg.label}
                              type="button"
                              onClick={() => onSelectService(service.id, `${pkg.label} — ${pkg.price}`)}
                              className="group flex w-full items-center justify-between py-3 text-left text-sm transition-colors hover:text-[#171717]"
                            >
                              <span className="text-[#5D5B56] transition-colors group-hover:text-[#171717]">
                                {pkg.label}
                              </span>
                              <span className="flex items-center gap-2 font-medium tabular-nums text-[#171717]">
                                {pkg.price}
                                <ArrowUpRight
                                  className="h-3.5 w-3.5 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                  strokeWidth={1.5}
                                />
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-baseline justify-between border-y border-[#D9D6CF] py-4">
                        <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#5D5B56]">
                          Investment
                        </span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl font-normal tabular-nums text-[#171717]">
                            {service.singlePrice}
                          </span>
                          <span className="text-xs text-[#5D5B56]">{service.priceNote}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-8">
                    <MagneticButton>
                      <button
                        type="button"
                        onClick={() => onSelectService(service.id)}
                        className="group inline-flex h-11 items-center gap-3 whitespace-nowrap border border-[#171717] bg-transparent px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors duration-200 hover:bg-[#171717] hover:text-[#F3F1ED] active:scale-[0.98]"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </button>
                    </MagneticButton>
                  </div>
                </div>

                {/* Visual mockup column */}
                <div className={`lg:col-span-7 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}>
                  <motion.div
                    whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {renderMockup(service.id)}
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
