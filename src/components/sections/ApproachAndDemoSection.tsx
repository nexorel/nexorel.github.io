import React, { useEffect, useRef, useState } from 'react';
import { Play, Shield, Server, Activity } from 'lucide-react';
import { APPROACH_STEPS } from '../../data/company';
import { INFRA_TIERS, INTEGRATION_CHAIN } from '../../data/infrastructure';

interface ApproachAndDemoSectionProps {
  onStartProject: () => void;
  onSelectService: (serviceValue: string) => void;
}

export const ApproachAndDemoSection: React.FC<ApproachAndDemoSectionProps> = ({
  onStartProject,
  onSelectService,
}) => {
  const [activePhase, setActivePhase] = useState(2); // 03 Engineer expanded by default
  const [playerTab, setPlayerTab] = useState<'trace' | 'infra'>('trace');
  const [activeHop, setActiveHop] = useState(0);
  const [activeTier, setActiveTier] = useState(INFRA_TIERS[2].id);
  const [tracing, setTracing] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const runTrace = () => {
    setPlayerTab('trace');
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    setActiveHop(0);
    setTracing(true);
    let idx = 0;
    timerRef.current = window.setInterval(() => {
      idx += 1;
      if (idx >= INTEGRATION_CHAIN.length) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setTracing(false);
        return;
      }
      setActiveHop(idx);
    }, 620);
  };

  const hop = INTEGRATION_CHAIN[activeHop];
  const tier = INFRA_TIERS.find((t) => t.id === activeTier) ?? INFRA_TIERS[2];

  return (
    <>
      {/* 1. Light Section: Expandable 5-Phase Horizontal Strip (matching reference carousel rhythm) */}
      <section id="approach" className="py-20 lg:py-24 bg-[#F1F3F8] text-[#0A1128]">
        <div className="container-arch">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-4 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#1D68CC]">
                Our Approach
              </p>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A1128] leading-[1.08] tracking-[-0.03em]">
                Five structured phases from problem to production
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed pt-1">
                Select any phase to inspect how AI Solutions architects, builds, and
                operates resilient systems.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col sm:flex-row gap-3 items-stretch min-h-[270px]">
              {APPROACH_STEPS.map((step, idx) => {
                const expanded = idx === activePhase;
                return (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => setActivePhase(idx)}
                    aria-expanded={expanded}
                    className={`relative rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between overflow-hidden ${
                      expanded
                        ? 'sm:flex-[2.6] bg-[#0A1128] text-white border-[#0A1128] shadow-[0_18px_40px_-18px_rgba(10,17,40,0.45)]'
                        : 'sm:flex-1 bg-white text-[#0A1128] border-slate-200 hover:border-[#2F80ED]/60'
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-xs font-semibold px-2 py-0.5 rounded ${
                            expanded
                              ? 'bg-[#2F80ED] text-white'
                              : 'bg-[#F1F3F8] text-[#1D68CC]'
                          }`}
                        >
                          {step.number}
                        </span>
                      </div>
                      <div
                        className={`font-display font-bold leading-tight ${
                          expanded ? 'text-2xl text-white' : 'text-base text-[#0A1128]'
                        }`}
                      >
                        {step.title}
                      </div>
                      {expanded && (
                        <p className="text-sm text-slate-300 leading-relaxed pt-1">
                          {step.description}
                        </p>
                      )}
                    </div>

                    <div
                      className={`mt-5 pt-3 border-t text-xs font-mono ${
                        expanded
                          ? 'border-white/15 text-[#7AB3FF]'
                          : 'border-slate-100 text-slate-500'
                      }`}
                    >
                      {expanded ? step.deliverable : 'Inspect'}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dark Floating CTA Banner (matching reference banner band) */}
      <section className="py-16 sm:py-20 bg-ambient-cta px-4">
        <div className="container-arch">
          <div className="rounded-2xl border border-white/15 bg-gradient-to-r from-[#0A1128] via-[#0F1836] to-[#0A1128] px-7 sm:px-12 py-10 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
            <h2 className="font-display font-bold text-2xl sm:text-4xl text-white leading-[1.12] max-w-xl tracking-[-0.025em]">
              Ready to stop losing hours to manual operations?
            </h2>
            <button
              type="button"
              onClick={onStartProject}
              className="btn-pill-glow inline-flex items-center justify-center h-12 px-8 text-sm shrink-0 cursor-pointer"
            >
              Let’s Build Something
            </button>
          </div>
        </div>
      </section>

      {/* 3. Light Split Interactive Architecture Player (matching reference split video section) */}
      <section
        id="infrastructure"
        className="py-20 lg:py-24 bg-[#F1F3F8] text-[#0A1128]"
      >
        <div className="container-arch">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column */}
            <div className="lg:col-span-5 space-y-5 lg:pr-8 lg:border-r lg:border-slate-300/80">
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-[#0A1128] leading-[1.08] tracking-[-0.03em]">
                Scale engineering output, without adding operational chaos
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                Explore how authenticated requests flow across Frontend, API Gateway,
                Backend, AI Services, Database, and External Systems—or inspect our
                4-tier cloud and model-serving architecture.
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={runTrace}
                  disabled={tracing}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#0A1128] hover:bg-[#152147] disabled:opacity-75 text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>{tracing ? 'Tracing Live…' : 'Trace Request'}</span>
                  {tracing ? (
                    <Activity className="w-4 h-4 text-[#7AB3FF]" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-[#7AB3FF] fill-current" />
                  )}
                </button>
              </div>
            </div>

            {/* Right dark interactive player console */}
            <div className="lg:col-span-7 rounded-2xl bg-[#0A1128] text-white border border-[#0A1128] shadow-[0_24px_56px_-22px_rgba(10,17,40,0.5)] overflow-hidden">
              {/* Top console switcher */}
              <div className="flex items-center justify-between gap-2 px-5 py-3 border-b border-white/10 bg-[#060B1A]">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPlayerTab('trace')}
                    className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                      playerTab === 'trace'
                        ? 'bg-[#1D68CC] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Request Trace (6 Hops)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlayerTab('infra')}
                    className={`px-3 py-1 rounded-full font-mono text-[11px] transition-colors cursor-pointer ${
                      playerTab === 'infra'
                        ? 'bg-[#1D68CC] text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    AI Infra Stack (4 Layers)
                  </button>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] text-slate-400">
                  Interactive Blueprint
                </span>
              </div>

              {playerTab === 'trace' ? (
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {INTEGRATION_CHAIN.map((node, idx) => {
                      const active = idx === activeHop;
                      const passed = idx < activeHop;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => {
                            if (timerRef.current !== null) {
                              window.clearInterval(timerRef.current);
                              timerRef.current = null;
                              setTracing(false);
                            }
                            setActiveHop(idx);
                          }}
                          className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#152147] border-[#2F80ED] text-white'
                              : passed
                                ? 'bg-[#0F1836] border-[#2F80ED]/40 text-slate-200'
                                : 'bg-[#060B1A] border-white/10 text-slate-300 hover:border-white/30'
                          }`}
                        >
                          <div className="font-mono text-[10px] text-[#7AB3FF]">
                            HOP {node.step}
                          </div>
                          <div className="font-display text-sm font-semibold mt-0.5">
                            {node.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-[#060B1A] border border-white/10 p-4 space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold text-lg text-white">
                        {hop.title}
                      </span>
                      <span className="font-mono text-xs text-[#7AB3FF]">
                        {hop.protocol}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {hop.role}
                    </p>
                    <div className="pt-2 border-t border-white/10 flex items-center gap-2 text-xs text-slate-300">
                      <Shield className="w-3.5 h-3.5 text-[#2F80ED] shrink-0" />
                      <span>{hop.security}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {INFRA_TIERS.map((item) => {
                      const active = item.id === activeTier;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveTier(item.id)}
                          className={`rounded-lg border p-3 text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#152147] border-[#2F80ED]'
                              : 'bg-[#060B1A] border-white/10 hover:border-white/30'
                          }`}
                        >
                          <div className="font-mono text-[10px] text-[#7AB3FF]">
                            {item.tier}
                          </div>
                          <div className="font-display text-sm font-semibold text-white mt-0.5">
                            {item.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="rounded-xl bg-[#060B1A] border border-white/10 p-4 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-[#7AB3FF]">
                      <Server className="w-3.5 h-3.5" />
                      <span>{tier.protocols}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {tier.description}
                    </p>
                    <p className="text-[11px] text-slate-400 pt-2 border-t border-white/10">
                      Scope note: AI Solutions architects on third-party cloud platforms—we do not claim to own physical GPU data centers.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom "Explore AI Solutions for:" underlined link row (matching reference) */}
          <div className="mt-16 pt-10 border-t border-slate-300/70 text-center space-y-4">
            <p className="font-display font-semibold text-base text-[#0A1128]">
              Explore AI Solutions for:
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2.5 text-sm font-semibold text-[#0A1128]">
              {[
                { label: 'Startups & MVPs', value: 'Custom Software Engineering' },
                { label: 'Small & Medium Businesses', value: 'Business Process Automation' },
                { label: 'AI & LLM Teams', value: 'LLM Integration & RAG' },
                { label: 'Operations & Cloud', value: 'Cloud Infrastructure & DevOps' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onSelectService(item.value)}
                  className="underline decoration-[#2F80ED] decoration-2 underline-offset-4 hover:text-[#1D68CC] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
