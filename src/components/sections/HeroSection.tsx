import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { SystemArchitectureCanvas } from '../visuals/SystemArchitectureCanvas';

interface HeroSectionProps {
  onExplore: () => void;
  onStartProject: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExplore,
  onStartProject,
}) => {
  return (
    <section
      id="hero"
      className="relative pt-[112px] pb-20 lg:pt-[136px] lg:pb-28 bg-[#0A1128] bg-grid-blueprint overflow-x-clip border-b border-white/10"
    >
      {/* Subtle architectural radial illumination (restrained, never neon) */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[#2F80ED]/10 blur-[120px] rounded-full"
        aria-hidden="true"
      />

      <div className="container-arch relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left column: Clear engineering statement & CTAs */}
          <div className="lg:col-span-6 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-[#0F1836] max-w-full"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#2F80ED] shrink-0" aria-hidden="true" />
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.11em] sm:tracking-[0.14em] text-slate-200 whitespace-nowrap">
                AI Engineering · Automation · Infra
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-display font-bold text-white text-[2.35rem] sm:text-[3.15rem] xl:text-[3.45rem] leading-[1.08] tracking-[-0.035em]"
            >
              <span className="block sm:whitespace-nowrap">Engineering Intelligence.</span>
              <span className="block text-[#2F80ED] sm:whitespace-nowrap">Building What’s Next.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl"
            >
              We engineer AI-powered systems, intelligent automation, and scalable
              software infrastructure that help businesses operate smarter and grow faster.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
            >
              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-sm font-semibold border border-[#2F80ED]/70 transition-colors cursor-pointer"
              >
                <span>Let’s Build Something</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onExplore}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#0F1836] hover:bg-[#152147] text-white text-sm font-medium border border-white/15 hover:border-white/30 transition-colors cursor-pointer"
              >
                <span>Explore Our Capabilities</span>
                <ArrowDownRight className="w-4 h-4 text-[#2F80ED]" aria-hidden="true" />
              </button>
            </motion.div>

            {/* Technical index strip */}
            <motion.dl
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.34 }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg"
            >
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  Focus
                </dt>
                <dd className="text-sm font-medium text-white mt-1">AI & Systems</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  Scope
                </dt>
                <dd className="text-sm font-medium text-white mt-1">Build to Deploy</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                  Markets
                </dt>
                <dd className="text-sm font-medium text-white mt-1">Global Delivery</dd>
              </div>
            </motion.dl>
          </div>

          {/* Right column: Interactive multi-layer system topology */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <SystemArchitectureCanvas />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
