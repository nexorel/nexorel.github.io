import React, { useEffect, useState } from 'react';
import { Play, Pause, ChevronLeft, ChevronRight } from 'lucide-react';
import { WORKFLOW_SCENARIOS } from '../../data/agentWorkflows';

export const AgentWorkflowSection: React.FC = () => {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const scenario = WORKFLOW_SCENARIOS[scenarioIdx];
  const stage = scenario.stages[stageIdx];

  useEffect(() => {
    if (!isPlaying) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setStageIdx((prev) => (prev + 1) % scenario.stages.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isPlaying, scenario.stages.length]);

  const handleScenarioChange = (idx: number) => {
    setScenarioIdx(idx);
    setStageIdx(0);
  };

  return (
    <section
      id="agents"
      className="py-20 lg:py-28 bg-[#060B1A] border-b border-white/10"
    >
      <div className="container-arch">
        {/* Heading + scenario selector */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
              04 / AI Agents & Automation
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.12]">
              How Intelligent Agents Connect Real Business Systems
            </h2>
            <p className="text-slate-300 leading-relaxed text-[15px]">
              Inspect a complete seven-stage execution flow. Switch scenarios, step
              through nodes, and examine the structured JSON passed at each boundary.
            </p>
          </div>

          {/* Playback controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setStageIdx((prev) => (prev - 1 + scenario.stages.length) % scenario.stages.length)
              }
              aria-label="Previous workflow stage"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/15 bg-[#0A1128] text-white hover:border-[#2F80ED] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-[#2F80ED]/60 bg-[#1D68CC] hover:bg-[#2471D9] text-white text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => setStageIdx((prev) => (prev + 1) % scenario.stages.length)}
              aria-label="Next workflow stage"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-white/15 bg-[#0A1128] text-white hover:border-[#2F80ED] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scenario tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="Agent workflow scenarios"
        >
          {WORKFLOW_SCENARIOS.map((sc, idx) => {
            const active = idx === scenarioIdx;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleScenarioChange(idx)}
                className={`px-4 py-2 rounded-md text-sm font-medium border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#152147] border-[#2F80ED] text-white'
                    : 'bg-[#0A1128] border-white/12 text-slate-300 hover:text-white hover:border-white/30'
                }`}
              >
                {sc.label}
              </button>
            );
          })}
        </div>

        {/* 7-stage visual pipeline */}
        <div className="rounded-xl border border-white/12 bg-[#0A1128] p-5 sm:p-6 lg:p-8 space-y-8">
          <p className="text-sm text-slate-300">{scenario.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
            {scenario.stages.map((s, idx) => {
              const isActive = idx === stageIdx;
              const isCompleted = idx < stageIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStageIdx(idx);
                    setIsPlaying(false);
                  }}
                  aria-pressed={isActive}
                  className={`relative text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#152147] border-[#2F80ED] text-white'
                      : isCompleted
                        ? 'bg-[#0F1836] border-[#2F80ED]/40 text-slate-200'
                        : 'bg-[#060B1A] border-white/10 text-slate-300 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className={`font-mono text-[10px] tracking-[0.12em] ${
                        isActive ? 'text-[#7AB3FF]' : 'text-slate-400'
                      }`}
                    >
                      {s.index}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isActive
                          ? 'bg-[#2F80ED]'
                          : isCompleted
                            ? 'bg-[#2F80ED]/60'
                            : 'bg-white/20'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="font-display text-[13px] font-semibold leading-snug text-white">
                    {s.shortTitle}
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 mt-1 truncate">
                    {s.system.split(' ')[0]}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active node detail + JSON payload inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4 border-t border-white/10">
            <div className="lg:col-span-6 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-[#2F80ED]/15 text-[#7AB3FF] border border-[#2F80ED]/40">
                  Stage {stage.index} / 07
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {stage.protocol}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white">
                {stage.title}
              </h3>
              <p className="font-mono text-xs text-[#7AB3FF]">{stage.system}</p>
              <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed pt-1">
                {stage.description}
              </p>
            </div>

            <div className="lg:col-span-6 rounded-lg border border-white/12 bg-[#060B1A] overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 bg-[#0F1836]/70">
                <span className="font-mono text-[11px] text-slate-300">
                  payload.{stage.id}.json
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                  Illustrative Example
                </span>
              </div>
              <pre className="p-4 overflow-x-auto text-xs font-mono leading-relaxed text-[#CBD5E1]">
                <code>{stage.payload}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
