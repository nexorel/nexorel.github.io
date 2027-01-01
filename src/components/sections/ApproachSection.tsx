import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { APPROACH_STEPS } from '../../data/company';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export const ApproachSection: React.FC = () => {
  const containerRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.approach-step-card', {
          y: 22,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: '.approach-grid',
            start: 'top 82%',
            once: true,
          },
        });
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      id="approach"
      ref={containerRef}
      className="py-20 lg:py-28 bg-[#060B1A] border-b border-white/10"
    >
      <div className="container-arch">
        <div className="max-w-3xl space-y-4 mb-12 lg:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
            08 / Our Approach
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.1]">
            A Structured Path From Problem to Production
          </h2>
          <p className="text-slate-300 leading-relaxed text-[15px] sm:text-base">
            Every engagement follows five clear engineering phases—eliminating guesswork
            before infrastructure or AI models are committed.
          </p>
        </div>

        <div className="approach-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {APPROACH_STEPS.map((step, idx) => (
            <div
              key={step.number}
              className="approach-step-card relative flex flex-col justify-between rounded-xl border border-white/12 bg-[#0A1128] p-6"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-sm font-semibold text-[#2F80ED]">
                    {step.number}
                  </span>
                  {idx < APPROACH_STEPS.length - 1 && (
                    <span
                      className="hidden lg:block h-px w-8 bg-white/15"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2.5">
                  {step.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10">
                <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Deliverable
                </div>
                <div className="text-xs font-medium text-white mt-1">
                  {step.deliverable}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
