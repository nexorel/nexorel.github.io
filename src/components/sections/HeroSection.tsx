import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';

interface HeroSectionProps {
  onExplore: () => void;
  onStartProject: () => void;
  onOpenSelector?: () => void;
}

const STATUS_MESSAGES = [
  '[ENGINEERING INTELLIGENCE...]',
  '[ORCHESTRATING AI AGENTS...]',
  '[AUTOMATING WORKFLOWS...]',
  '[DEPLOYING CLOUD INFRA...]',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplore,
  onStartProject,
}) => {
  const [statusIdx, setStatusIdx] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const id = window.setInterval(() => {
      setStatusIdx((prev) => (prev + 1) % STATUS_MESSAGES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <section
      id="hero"
      className="relative bg-ambient-hero pt-[148px] sm:pt-[172px] pb-16 sm:pb-24 overflow-x-clip"
    >
      {/* Subtle precision grid overlay faded at edges */}
      <div
        className="pointer-events-none absolute inset-0 bg-grid-blueprint opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000_25%,transparent_75%)]"
        aria-hidden="true"
      />

      <div className="container-arch relative flex flex-col items-center text-center">
        {/* Animated cycling status pill (matching reference [COMPILING...] badge) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 h-10 pl-1.5 pr-4 rounded-full border border-white/15 bg-[#0A1128]/85 backdrop-blur-md shadow-[0_8px_28px_rgba(0,0,0,0.35)] mb-8"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/10 border border-[#2F80ED]/45 text-[#7AB3FF]">
            <Zap className="w-3.5 h-3.5 animate-pulse-soft" aria-hidden="true" />
          </span>
          <span className="relative overflow-hidden min-w-[205px] sm:min-w-[228px] h-5 flex items-center justify-center font-mono text-[11px] sm:text-xs tracking-[0.06em] text-slate-100">
            <AnimatePresence mode="wait">
              <motion.span
                key={STATUS_MESSAGES[statusIdx]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="whitespace-nowrap"
              >
                {STATUS_MESSAGES[statusIdx]}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>

        {/* Centered bold headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-bold text-white text-[2.45rem] sm:text-[3.65rem] lg:text-[4.35rem] leading-[1.06] tracking-[-0.035em] max-w-4xl"
        >
          Engineering Intelligence.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#CBE2FF] to-[#2F80ED]">
            Building What’s Next.
          </span>
        </motion.h1>

        {/* Supporting subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl"
        >
          We engineer AI-powered systems, intelligent automation, and scalable
          software infrastructure that help businesses operate smarter and grow faster.
        </motion.p>

        {/* Luminous white pill primary CTA + subtle explore action */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <button
            type="button"
            onClick={onStartProject}
            className="btn-pill-glow inline-flex items-center justify-center gap-2 h-13 px-8 text-[15px] cursor-pointer"
          >
            <span>Let’s Build Something</span>
          </button>

          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full text-sm font-medium text-slate-200 hover:text-white border border-white/15 hover:border-white/35 bg-white/[0.03] transition-colors cursor-pointer"
          >
            <span>Explore Solutions</span>
            <ArrowRight className="w-4 h-4 text-[#7AB3FF]" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};
