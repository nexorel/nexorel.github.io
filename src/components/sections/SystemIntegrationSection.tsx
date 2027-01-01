import React, { useEffect, useRef, useState } from 'react';
import { Activity, Shield, ArrowRight } from 'lucide-react';
import { INTEGRATION_CHAIN } from '../../data/infrastructure';

export const SystemIntegrationSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tracing, setTracing] = useState(false);
  const timerRef = useRef<number | null>(null);

  const activeNode = INTEGRATION_CHAIN[activeIdx];

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleTrace = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
    }
    setActiveIdx(0);
    setTracing(true);
    let current = 0;
    timerRef.current = window.setInterval(() => {
      current += 1;
      if (current >= INTEGRATION_CHAIN.length) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setTracing(false);
        return;
      }
      setActiveIdx(current);
    }, 650);
  };

  return (
    <section
      id="integration"
      className="py-20 lg:py-28 bg-[#060B1A] border-b border-white/10"
    >
      <div className="container-arch">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
              06 / Software Engineering & System Integration
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.12]">
              Connecting Frontend, APIs, AI & External Systems
            </h2>
            <p className="text-slate-300 leading-relaxed text-[15px]">
              Trace how a single authenticated business request traverses every layer of
              a custom software architecture—with explicit contracts and security gates.
            </p>
          </div>
          <button
            type="button"
            onClick={handleTrace}
            disabled={tracing}
            className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] disabled:opacity-70 text-white text-sm font-semibold border border-[#2F80ED]/60 transition-colors cursor-pointer shrink-0"
          >
            <Activity className="w-4 h-4" aria-hidden="true" />
            <span>{tracing ? 'Tracing Request…' : 'Trace Request'}</span>
          </button>
        </div>

        {/* Horizontal 6-node architecture chain */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 mb-6">
          {INTEGRATION_CHAIN.map((node, idx) => {
            const isActive = idx === activeIdx;
            const isPassed = idx < activeIdx;
            return (
              <div key={node.id} className="relative flex flex-col">
                <button
                  type="button"
                  onClick={() => {
                    if (timerRef.current !== null) {
                      window.clearInterval(timerRef.current);
                      timerRef.current = null;
                      setTracing(false);
                    }
                    setActiveIdx(idx);
                  }}
                  aria-pressed={isActive}
                  className={`flex-1 text-left rounded-lg border p-4 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#152147] border-[#2F80ED] text-white'
                      : isPassed
                        ? 'bg-[#0F1836] border-[#2F80ED]/40 text-slate-200'
                        : 'bg-[#0A1128] border-white/12 text-slate-300 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-[#7AB3FF]">
                      HOP {node.step}
                    </span>
                    {idx < INTEGRATION_CHAIN.length - 1 && (
                      <ArrowRight
                        className={`hidden lg:block w-3.5 h-3.5 ${
                          isActive || isPassed ? 'text-[#2F80ED]' : 'text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <div className="font-display font-semibold text-base text-white">
                    {node.title}
                  </div>
                  <div className="text-xs text-slate-400 mt-1 leading-snug">
                    {node.subtitle}
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Hop inspector */}
        <div className="rounded-xl border border-white/12 bg-[#0A1128] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">
              Active Layer · Hop {activeNode.step}
            </div>
            <div className="font-display font-bold text-xl text-white">
              {activeNode.title}
            </div>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {activeNode.role}
            </p>
          </div>
          <div className="border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">
              Transport & Interface
            </div>
            <div className="font-mono text-sm text-[#7AB3FF] font-medium">
              {activeNode.protocol}
            </div>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Explicit request IDs and typed error envelopes propagate across every boundary.
            </p>
          </div>
          <div className="border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
            <div className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-slate-400 mb-1.5">
              <Shield className="w-3.5 h-3.5 text-[#2F80ED]" aria-hidden="true" />
              <span>Security Boundary</span>
            </div>
            <div className="text-sm font-medium text-white">
              {activeNode.security}
            </div>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Least-privilege access checks enforced before executing business logic or model calls.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
