import React, { useState } from 'react';
import { Server, Check } from 'lucide-react';
import { INFRA_TIERS } from '../../data/infrastructure';

export const InfrastructureSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(INFRA_TIERS[2].id);
  const activeTier = INFRA_TIERS.find((t) => t.id === activeId) ?? INFRA_TIERS[2];

  return (
    <section
      id="infrastructure"
      className="py-20 lg:py-28 bg-[#0A1128] bg-grid-blueprint border-b border-white/10"
    >
      <div className="container-arch">
        <div className="max-w-3xl space-y-4 mb-12 lg:mb-14">
          <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
            05 / AI Infrastructure & Computing
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.75rem] text-white leading-[1.1]">
            Reliable AI Depends on Serious Infrastructure
          </h2>
          <p className="text-slate-300 leading-relaxed text-[15px] sm:text-base">
            Models alone do not create production reliability. Serving, queueing,
            containerization, networking, and observability determine whether an AI system
            actually holds up in business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive 4-tier architecture stack */}
          <div className="lg:col-span-6 space-y-3" role="group" aria-label="AI Infrastructure layers">
            {INFRA_TIERS.map((tier, idx) => {
              const isSelected = tier.id === activeId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setActiveId(tier.id)}
                  aria-pressed={isSelected}
                  className={`relative w-full text-left rounded-xl border p-5 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#152147] border-[#2F80ED]'
                      : 'bg-[#060B1A] border-white/12 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#7AB3FF]">
                        {tier.tier}
                      </span>
                      <div className="font-display font-semibold text-lg text-white">
                        {tier.title}
                      </div>
                      <div className="font-mono text-xs text-slate-400">
                        {tier.subtitle}
                      </div>
                    </div>
                    <span
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                        isSelected ? 'bg-[#2F80ED]' : 'bg-white/15'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  {/* Inter-layer connector ticks */}
                  {idx < INFRA_TIERS.length - 1 && (
                    <span
                      className="hidden sm:block absolute left-8 -bottom-3 w-px h-3 bg-[#2F80ED]/50"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Right detail panel */}
          <div className="lg:col-span-6 rounded-xl border border-white/12 bg-[#060B1A] p-6 sm:p-8 space-y-6">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7AB3FF]">
                  <Server className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{activeTier.tier} Specification</span>
                </div>
                <h3 className="font-display font-bold text-2xl text-white">
                  {activeTier.title}
                </h3>
              </div>
            </div>

            <p className="text-slate-200 text-sm sm:text-[15px] leading-relaxed">
              {activeTier.description}
            </p>

            {/* Components grid */}
            <div>
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-3">
                Core Building Blocks
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeTier.components.map((c) => (
                  <div
                    key={c}
                    className="rounded-md border border-white/10 bg-[#0A1128] px-3.5 py-2.5 text-sm font-medium text-white"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>

            {/* Protocols */}
            <div className="rounded-md border border-[#2F80ED]/30 bg-[#0F1836]/70 px-4 py-3">
              <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400">
                Typical Protocols & Interfaces
              </div>
              <div className="font-mono text-xs text-white mt-1">
                {activeTier.protocols}
              </div>
            </div>

            {/* Engineering considerations */}
            <div className="space-y-2.5 pt-1">
              <h4 className="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                Engineering Considerations
              </h4>
              {activeTier.considerations.map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="w-4 h-4 text-[#2F80ED] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-400 pt-4 border-t border-white/10 leading-relaxed">
              Scope note: AI Solutions designs, configures, and deploys on third-party
              cloud platforms and client environments. We do not own or operate physical
              data centers, proprietary foundation models, or private GPU clusters.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
