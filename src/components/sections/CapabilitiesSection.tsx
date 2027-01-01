import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import { CAPABILITIES, CapabilityItem } from '../../data/capabilities';
import { CapabilitySchematic } from '../visuals/CapabilitySchematic';

interface CapabilitiesSectionProps {
  onSelectServiceForContact: (serviceValue: string) => void;
}

export const CapabilitiesSection: React.FC<CapabilitiesSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [activeId, setActiveId] = useState<CapabilityItem['id']>(CAPABILITIES[0].id);
  const active = CAPABILITIES.find((c) => c.id === activeId) ?? CAPABILITIES[0];

  return (
    <section
      id="capabilities"
      className="py-20 lg:py-28 bg-[#0A1128] border-b border-white/10"
    >
      <div className="container-arch">
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-12 lg:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
            03 / What We Engineer
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.1]">
            Eight Core Disciplines. One Integrated Architecture.
          </h2>
          <p className="text-slate-300 leading-relaxed text-[15px] sm:text-base">
            Select a capability to inspect its system architecture, the business problem
            it addresses, and concrete engineering deliverables.
          </p>
        </div>

        {/* Interactive capability workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-white/12 bg-[#060B1A] overflow-hidden">
          {/* Capability index list */}
          <div
            role="tablist"
            aria-label="Engineering capabilities"
            className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-white/10 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 divide-y divide-white/5"
          >
            {CAPABILITIES.map((cap) => {
              const isSelected = cap.id === activeId;
              return (
                <button
                  key={cap.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`cap-panel-${cap.id}`}
                  onClick={() => setActiveId(cap.id)}
                  className={`relative text-left px-4 py-3.5 lg:px-5 lg:py-4 transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#152147] text-white'
                      : 'bg-transparent text-slate-300 hover:bg-[#0F1836] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <span
                      className="hidden lg:block absolute left-0 inset-y-0 w-[3px] bg-[#2F80ED]"
                      aria-hidden="true"
                    />
                  )}
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.14em] text-[#7AB3FF] uppercase">
                      {cap.code}
                    </span>
                    <span className="block font-display text-sm font-semibold truncate mt-0.5">
                      <span className="lg:hidden">{cap.shortLabel}</span>
                      <span className="hidden lg:inline">{cap.title}</span>
                    </span>
                  </div>
                  <ArrowRight
                    className={`hidden lg:block w-4 h-4 shrink-0 transition-transform ${
                      isSelected ? 'text-[#2F80ED] translate-x-0.5' : 'text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Active capability stage */}
          <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 bg-[#0A1128]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`cap-panel-${active.id}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#7AB3FF]">
                      {active.code}
                    </span>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
                      {active.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectServiceForContact(active.contactValue)}
                    className="inline-flex items-center gap-2 h-10 px-4 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-sm font-semibold border border-[#2F80ED]/60 transition-colors cursor-pointer"
                  >
                    <span>{active.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Bespoke architectural schematic */}
                <div className="rounded-lg border border-white/10 bg-[#060B1A] p-4 sm:p-5 bg-dots-subtle">
                  <CapabilitySchematic id={active.id} />
                </div>

                <p className="text-slate-200 leading-relaxed text-[15px]">
                  {active.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Problem addressed */}
                  <div className="rounded-lg border border-white/10 bg-[#0F1836]/70 p-4 sm:p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-2">
                      Business Problem Addressed
                    </h4>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {active.problemSolved}
                    </p>
                  </div>

                  {/* Technical deliverables */}
                  <div className="rounded-lg border border-white/10 bg-[#0F1836]/70 p-4 sm:p-5">
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-2.5">
                      Engineering Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {active.deliverables.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-slate-200">
                          <Check className="w-4 h-4 text-[#2F80ED] shrink-0 mt-0.5" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack tags */}
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mr-1">
                    Typical Stack:
                  </span>
                  {active.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2.5 py-1 rounded bg-[#060B1A] border border-white/12 text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
