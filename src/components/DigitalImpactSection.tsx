import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Qualitative curve illustrating organic reach momentum (no fabricated intermediate metrics)
const CURVE_POINTS = [
  { x: 40, y: 242, label: 'Publish' },
  { x: 165, y: 230, label: 'Initial' },
  { x: 295, y: 196, label: 'Discovery' },
  { x: 425, y: 146, label: 'Shares' },
  { x: 560, y: 84, label: 'Momentum' },
  { x: 680, y: 38, label: '10.1K+ views' },
];

const LINE_PATH =
  'M 40 242 C 110 240, 125 234, 165 230 C 225 224, 245 210, 295 196 C 350 180, 380 165, 425 146 C 480 122, 515 104, 560 84 C 605 64, 640 48, 680 38';

const AREA_PATH = `${LINE_PATH} L 680 264 L 40 264 Z`;

export function DigitalImpactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<SVGGElement>(null);
  const metricRef = useRef<HTMLDivElement>(null);

  const isInView = useInView(metricRef, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();

  const [displayViews, setDisplayViews] = useState(shouldReduceMotion ? 10.1 : 0);
  const [displayFollowers, setDisplayFollowers] = useState(shouldReduceMotion ? 5 : 0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Numerical counter animation triggered once on scroll
  useEffect(() => {
    if (!isInView || shouldReduceMotion) return;

    const durationMs = 1350;
    const start = performance.now();
    let frame = 0;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayViews(Number((eased * 10.1).toFixed(1)));
      setDisplayFollowers(Math.round(eased * 5));
      if (progress < 1) {
        frame = requestAnimationFrame(step);
      }
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, shouldReduceMotion]);

  // GSAP ScrollTrigger progressive SVG line drawing
  useEffect(() => {
    if (!sectionRef.current || !pathRef.current || !areaRef.current || !dotsRef.current) return;

    const path = pathRef.current;
    const length = path.getTotalLength();
    const dots = dotsRef.current.querySelectorAll('circle');

    if (shouldReduceMotion) {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: 0 });
      gsap.set(areaRef.current, { opacity: 1 });
      gsap.set(dots, { scale: 1, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      gsap.set(areaRef.current, { opacity: 0 });
      gsap.set(dots, { scale: 0, opacity: 0, transformOrigin: 'center center' });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 72%',
          once: true,
        },
      });

      tl.to(path, {
        strokeDashoffset: 0,
        duration: 1.7,
        ease: 'power2.inOut',
      })
        .to(
          areaRef.current,
          { opacity: 1, duration: 0.9, ease: 'power1.out' },
          '-=1.1'
        )
        .to(
          dots,
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            stagger: 0.14,
            ease: 'power2.out',
          },
          '-=1.2'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  return (
    <section
      ref={sectionRef}
      className="dark-surface bg-[#171717] py-24 text-[#F3F1ED] md:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-6 md:px-12">
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Experiment facts */}
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-4">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#AAA8A2]">
                Digital Impact
              </p>
              <h2 className="text-[clamp(1.9rem,3.2vw,2.75rem)] font-normal leading-[1.15] tracking-[-0.02em] text-[#F3F1ED]">
                Small numbers.{' '}
                <span className="font-editorial text-[1.12em] italic text-[#F3F1ED]">
                  Meaningful insights.
                </span>
              </h2>
            </div>

            {/* Genuine organic experiment numbers */}
            <div
              ref={metricRef}
              className="grid grid-cols-2 gap-8 border-y border-[#2C2C29] py-8"
            >
              <div className="space-y-2">
                <p className="text-[clamp(2rem,3.5vw,3.1rem)] font-light leading-none tracking-[-0.025em] text-[#F3F1ED] tabular-nums">
                  {displayViews.toFixed(1)}K+
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#AAA8A2]">
                  Content Views
                </p>
              </div>
              <div className="space-y-2 border-l border-[#2C2C29] pl-8">
                <p className="text-[clamp(2rem,3.5vw,3.1rem)] font-light leading-none tracking-[-0.025em] text-[#F3F1ED] tabular-nums">
                  {displayFollowers}
                </p>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[#AAA8A2]">
                  Followers at the time
                </p>
              </div>
            </div>

            <motion.p
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[46ch] text-[14.5px] leading-[1.75] text-[#C8C5BE]"
            >
              An organic short-form content experiment run by ADNYTE—not a client campaign—demonstrating
              how thoughtful hook structure and audience distribution can extend reach far beyond a
              small starting audience.
            </motion.p>
          </div>

          {/* Right: Minimal upward line visualisation */}
          <div className="lg:col-span-7">
            <div className="border border-[#2C2C29] bg-[#1C1C1B] p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.18em] text-[#AAA8A2]">
                <span>Organic Distribution Curve</span>
                <span>Single Studio Experiment</span>
              </div>

              <div className="relative">
                <svg
                  viewBox="0 0 720 296"
                  fill="none"
                  role="img"
                  aria-label="Upward curve illustrating organic short-form content distribution reaching 10.1K+ views from 5 followers"
                  className="h-auto w-full"
                >
                  <defs>
                    <linearGradient id="adnyteCurveFade" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F3F1ED" stopOpacity="0.14" />
                      <stop offset="100%" stopColor="#F3F1ED" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Minimal horizontal hairline grid */}
                  {[40, 114, 188, 264].map((y) => (
                    <line
                      key={y}
                      x1="40"
                      x2="680"
                      y1={y}
                      y2={y}
                      stroke="#2C2C29"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Area under curve */}
                  <path ref={areaRef} d={AREA_PATH} fill="url(#adnyteCurveFade)" />

                  {/* Animated upward stroke */}
                  <path
                    ref={pathRef}
                    d={LINE_PATH}
                    stroke="#F3F1ED"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />

                  {/* Interactive milestone dots */}
                  <g ref={dotsRef}>
                    {CURVE_POINTS.map((pt, idx) => (
                      <g
                        key={pt.label}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onMouseLeave={() => setHoveredIdx(null)}
                      >
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r={hoveredIdx === idx ? 7 : idx === CURVE_POINTS.length - 1 ? 5 : 3.5}
                          fill={idx === CURVE_POINTS.length - 1 || hoveredIdx === idx ? '#F3F1ED' : '#171717'}
                          stroke="#F3F1ED"
                          strokeWidth="1.5"
                          className="transition-all duration-200"
                        />
                        <text
                          x={pt.x}
                          y="286"
                          textAnchor={idx === 0 ? 'start' : idx === CURVE_POINTS.length - 1 ? 'end' : 'middle'}
                          fill={hoveredIdx === idx ? '#F3F1ED' : '#AAA8A2'}
                          fontSize="11"
                          letterSpacing="0.08em"
                          fontFamily="Open Sans, sans-serif"
                        >
                          {pt.label}
                        </text>
                      </g>
                    ))}
                  </g>
                </svg>

                {/* Quiet contextual caption on final point */}
                <p className="mt-4 text-right text-[11px] text-[#AAA8A2]">
                  Illustrative distribution shape · Single verified outcome: 10.1K+ views at 5 followers
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
