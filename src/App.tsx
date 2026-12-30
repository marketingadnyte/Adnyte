import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { BRAND, type ServiceId } from './lib/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { DigitalImpactSection } from './components/DigitalImpactSection';
import { BeyondTheNumbersSection } from './components/BeyondTheNumbersSection';
import { SelectedWorkSection } from './components/SelectedWorkSection';
import { WhyAdnyteSection } from './components/WhyAdnyteSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const [showIntro, setShowIntro] = useState(true);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [preselectedPackage, setPreselectedPackage] = useState<string>('');

  // Brief, refined initial logo reveal curtain that resolves smoothly
  useEffect(() => {
    if (shouldReduceMotion) {
      setShowIntro(false);
      return;
    }
    const timer = window.setTimeout(() => setShowIntro(false), 650);
    return () => window.clearTimeout(timer);
  }, [shouldReduceMotion]);

  const handleSelectService = (service: ServiceId, packageLabel?: string) => {
    setPreselectedService(service);
    setPreselectedPackage(packageLabel ?? '');
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F3F1ED] text-[#171717]">
        {/* Refined opening ADNYTE logo reveal */}
        <AnimatePresence>
          {showIntro && (
            <motion.div
              key="adnyte-intro"
              initial={{ opacity: 1 }}
              exit={{ y: '-100%' }}
              transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F3F1ED]"
              aria-hidden="true"
            >
              <motion.picture
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              >
                <source type="image/webp" srcSet={BRAND.logoSrcSet} sizes="80px" />
                <img
                  src={BRAND.logoFallbackSrc}
                  alt="ADNYTE"
                  width={256}
                  height={256}
                  fetchPriority="high"
                  decoding="sync"
                  className="h-16 w-auto mix-blend-multiply sm:h-20"
                />
              </motion.picture>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.2 }}
                className="mt-4 text-[10px] font-medium uppercase tracking-[0.28em] text-[#5D5B56]"
              >
                {BRAND.positioning}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>

        <Navbar />

        <main>
          <Hero />
          <ServicesSection onSelectService={handleSelectService} />
          <DigitalImpactSection />
          <BeyondTheNumbersSection />
          <SelectedWorkSection />
          <WhyAdnyteSection />
          <ContactSection
            preselectedService={preselectedService}
            preselectedPackage={preselectedPackage}
          />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
