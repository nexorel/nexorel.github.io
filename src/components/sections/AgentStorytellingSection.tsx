import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Webhook,
  FileText,
  Globe,
  Zap,
  Database,
  Clock,
  CheckCircle2,
  ShieldCheck,
  Server,
} from 'lucide-react';

interface AgentStorytellingSectionProps {
  onStartProject: () => void;
}

interface StoryItem {
  id: string;
  title: string;
  description: string;
}

const STORIES: StoryItem[] = [
  {
    id: 'triggers',
    title: 'Captures every business trigger automatically',
    description:
      'Ingest incoming webhooks, PDFs, emails, and API events around the clock—normalizing payloads before routing them through intelligent agents.',
  },
  {
    id: 'workflows',
    title: 'Orchestrates multi-step LLM & n8n workflows',
    description:
      'Chain model extraction, JSON schema validation, conditional routing, and CRM/ERP updates with retries and human-in-the-loop checkpoints.',
  },
  {
    id: 'rag',
    title: 'Grounds responses in your private knowledge',
    description:
      'Combine PostgreSQL records with vector embeddings so every LLM output cites verified company documents instead of guessing.',
  },
  {
    id: 'infra',
    title: 'Deploys cleanly on hardened cloud infrastructure',
    description:
      'Package services in Docker, roll out via Kubernetes and GitHub Actions CI/CD, and observe latency and health in Prometheus and Grafana.',
  },
];

const OrbitalRings: React.FC = () => (
  <svg
    viewBox="0 0 560 440"
    fill="none"
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
  >
    <circle cx="280" cy="220" r="95" stroke="rgba(47,128,237,0.22)" strokeWidth="1" />
    <circle cx="280" cy="220" r="150" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
    <circle cx="280" cy="220" r="205" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
    <circle cx="195" cy="145" r="4" fill="rgba(47,128,237,0.55)" />
    <circle cx="408" cy="175" r="3.5" fill="rgba(255,255,255,0.28)" />
    <circle cx="345" cy="340" r="4" fill="rgba(47,128,237,0.45)" />
    <circle cx="148" cy="295" r="3" fill="rgba(255,255,255,0.25)" />
  </svg>
);

const SceneTriggers: React.FC = () => (
  <div className="relative h-[380px] sm:h-[430px] w-full flex items-center justify-center">
    <OrbitalRings />

    {/* Connecting dotted SVG lines anchored cleanly between cards and center hub */}
    <svg viewBox="0 0 560 430" fill="none" aria-hidden="true" className="absolute inset-0 w-full h-full">
      <path d="M135 162V215H186" stroke="#7AB3FF" strokeWidth="1.5" className="animate-dotted-flow" />
      <path d="M432 162V215H374" stroke="#7AB3FF" strokeWidth="1.5" className="animate-dotted-flow" />
      <path d="M280 250V350H328" stroke="#7AB3FF" strokeWidth="1.5" className="animate-dotted-flow" />
    </svg>

    {/* Top-left Webhook card */}
    <div className="absolute top-6 left-2 sm:left-8 w-[205px] sm:w-[230px] rounded-xl border border-white/15 bg-[#0F1836]/92 backdrop-blur-md p-3.5 shadow-2xl">
      <div className="flex items-center justify-between text-[10px] font-mono text-[#7AB3FF] mb-2">
        <span className="inline-flex items-center gap-1.5">
          <Webhook className="w-3 h-3" /> 11:17 AM · Webhook
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-[#2F80ED]" />
      </div>
      <div className="h-2 w-28 rounded bg-white/25 mb-1.5" />
      <div className="flex items-end gap-0.5 h-6 my-2" aria-hidden="true">
        {[30, 55, 80, 40, 95, 65, 50, 88, 60, 35, 72, 92, 48, 62, 36, 75].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-sm bg-[#2F80ED]/70"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-300">
        <span>POST /api/intake</span>
        <span className="text-[#7AB3FF]">200 OK</span>
      </div>
    </div>

    {/* Top-right PDF Intake card */}
    <div className="hidden sm:block absolute top-10 right-4 w-[215px] rounded-xl border border-white/15 bg-[#0F1836]/92 backdrop-blur-md p-3.5 shadow-2xl">
      <div className="flex items-center justify-between text-[10px] font-mono text-slate-300 mb-2.5">
        <span className="inline-flex items-center gap-1.5 text-[#7AB3FF]">
          <FileText className="w-3 h-3" /> 6:43 PM · PDF
        </span>
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-white/20" />
        <div className="h-2 w-3/4 rounded bg-white/15" />
      </div>
      <div className="mt-3 text-[10px] font-mono text-slate-400">
        invoice_batch.pdf · parsed
      </div>
    </div>

    {/* Center AI Agent Core hub */}
    <div className="relative z-10 rounded-2xl border border-[#2F80ED]/55 bg-[#0A1128] px-6 py-5 shadow-[0_0_60px_rgba(47,128,237,0.28)]">
      <div className="font-display text-lg sm:text-xl font-medium text-white text-center whitespace-nowrap">
        How should we route this?
      </div>
      <span className="absolute -bottom-3 -right-3 w-8 h-8 rounded-lg bg-[#1D68CC] border border-[#7AB3FF]/60 flex items-center justify-center text-white shadow-lg">
        <Zap className="w-4 h-4" />
      </span>
    </div>

    {/* Bottom-right CRM Event card */}
    <div className="absolute bottom-5 right-3 sm:right-12 w-[215px] sm:w-[235px] rounded-xl border border-white/15 bg-[#0F1836]/92 backdrop-blur-md p-3.5 shadow-2xl">
      <div className="flex items-center gap-2 text-[10px] font-mono text-[#7AB3FF] mb-2">
        <Globe className="w-3 h-3" />
        <span>9:10 PM · CRM Sync</span>
      </div>
      <div className="space-y-1.5">
        <div className="h-2 w-full rounded bg-white/20" />
        <div className="h-2 w-2/3 rounded bg-[#2F80ED]/45" />
      </div>
    </div>
  </div>
);

const SceneWorkflows: React.FC = () => (
  <div className="relative h-[380px] sm:h-[430px] w-full flex items-center justify-center">
    <OrbitalRings />
    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center w-full max-w-[560px]">
      {/* Left step bubbles */}
      <div className="sm:col-span-7 space-y-2.5">
        <div className="rounded-xl border border-white/12 bg-[#0F1836] p-3 text-xs text-slate-200 max-w-[260px] ml-auto flex items-start gap-2.5">
          <span>New vendor invoice received. Extracting fields &amp; checking schema.</span>
          <span className="shrink-0 w-6 h-6 rounded-md bg-[#1D68CC] flex items-center justify-center text-white">
            <Zap className="w-3.5 h-3.5" />
          </span>
        </div>
        <div className="rounded-xl border border-white/12 bg-[#060B1A] p-2.5 text-xs text-slate-300 max-w-[210px]">
          Validate JSON &amp; route to ERP
        </div>
        {/* Luminous divider pill matching reference "1 day later" bar */}
        <div className="rounded-full border border-[#2F80ED]/65 bg-gradient-to-r from-[#0F1836] via-[#1D68CC]/55 to-[#0F1836] px-4 py-2 text-center font-mono text-[11px] text-white shadow-[0_0_26px_rgba(47,128,237,0.35)] flex items-center justify-center gap-2">
          <Clock className="w-3.5 h-3.5 text-[#7AB3FF]" />
          <span>schema.validated · n8n flow</span>
        </div>
        <div className="rounded-xl border border-white/12 bg-[#0F1836] p-3 text-xs text-slate-200 max-w-[250px] ml-auto flex items-start gap-2.5">
          <span>Record queued for team review with zero duplicate writes.</span>
          <CheckCircle2 className="w-4 h-4 text-[#7AB3FF] shrink-0 mt-0.5" />
        </div>
      </div>

      {/* Right layered execution queue card */}
      <div className="hidden sm:block sm:col-span-5 rounded-xl border border-white/20 bg-[#0A1128] p-3 shadow-2xl space-y-2">
        <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7AB3FF] px-2 py-1 rounded bg-[#2F80ED]/15">
          Execution Queue
        </div>
        {[
          { t: '09:00', name: 'pdf.extract', status: 'Done' },
          { t: '09:01', name: 'llm.structure', status: 'Active', active: true },
          { t: '09:01', name: 'api.upsert', status: 'Queued' },
          { t: '09:02', name: 'metrics.log', status: 'Queued' },
        ].map((row) => (
          <div
            key={row.name}
            className={`rounded-lg px-2.5 py-2 border text-[11px] ${
              row.active
                ? 'bg-white text-[#0A1128] border-white font-semibold'
                : 'bg-[#0F1836] text-slate-200 border-white/10'
            }`}
          >
            <div className="flex items-center justify-between font-mono text-[10px] opacity-80">
              <span>{row.t}</span>
              <span>{row.status}</span>
            </div>
            <div className="mt-0.5 font-mono">{row.name}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SceneRag: React.FC = () => (
  <div className="relative h-[380px] sm:h-[430px] w-full flex items-center justify-center">
    <OrbitalRings />
    <div className="relative z-10 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center w-full max-w-[540px]">
      {/* Left Knowledge Base Card */}
      <div className="sm:col-span-6 rounded-xl border border-white/15 bg-[#0F1836]/95 p-4 shadow-2xl space-y-3">
        <div className="flex items-center gap-2 font-mono text-[10px] text-[#7AB3FF] pb-2.5 border-b border-white/10">
          <Database className="w-3.5 h-3.5" />
          <span>Indexed: 100% Grounded</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#1D68CC]/25 border border-[#2F80ED]/50 flex items-center justify-center font-mono text-xs font-bold text-white">
            PG
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Knowledge Base</div>
            <div className="font-mono text-[10px] text-slate-400">PostgreSQL + Vectors</div>
          </div>
        </div>
        <div className="grid grid-cols-2 border-b border-white/10 text-[11px] font-mono text-center pt-1">
          <span className="pb-1.5 border-b-2 border-[#2F80ED] text-white">Chunks</span>
          <span className="pb-1.5 text-slate-400">Citations</span>
        </div>
        <div className="space-y-2 pt-1">
          <div className="h-2 w-full rounded bg-white/25" />
          <div className="h-2 w-4/5 rounded bg-[#2F80ED]/50" />
          <div className="h-2 w-3/5 rounded bg-white/15" />
        </div>
      </div>

      {/* Right Answer + Crisp White Verified Card */}
      <div className="sm:col-span-6 space-y-3">
        <div className="rounded-xl border border-[#2F80ED]/45 bg-[#152147]/95 p-3.5 text-xs text-slate-100 leading-relaxed shadow-xl">
          Retrieved verified context from internal policy docs before generating the final structured response.
        </div>
        <div className="rounded-xl bg-white text-[#0A1128] p-4 shadow-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-[#0A1128] text-white flex flex-col items-center justify-center font-mono text-[9px] leading-none shrink-0">
            <span className="text-[#7AB3FF] uppercase">DOC</span>
            <span className="font-bold text-sm mt-0.5">v2</span>
          </div>
          <div>
            <div className="font-display font-bold text-sm">Context Verified</div>
            <div className="text-[11px] text-slate-600">Cited directly from source</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const SceneInfra: React.FC = () => (
  <div className="relative h-[380px] sm:h-[430px] w-full flex items-center justify-center">
    <OrbitalRings />
    <div className="relative z-10 w-full max-w-[500px]">
      {/* Dark Kubernetes & CI/CD trace backdrop */}
      <div className="rounded-2xl border border-white/15 bg-[#060B1A] p-5 pt-24 sm:pt-28 shadow-2xl space-y-2.5 ml-auto w-full sm:w-[88%]">
        {[
          { step: 'CI Lint, Typecheck & Build', ok: 'Passed' },
          { step: 'Docker Non-Root Hardening', ok: 'Verified' },
          { step: 'Kubernetes Rolling Rollout', ok: 'Live' },
          { step: 'Prometheus & Grafana Alerts', ok: 'Active' },
        ].map((item) => (
          <div
            key={item.step}
            className="flex items-center justify-between gap-2 rounded-lg bg-[#0F1836] border border-white/10 px-3.5 py-2 text-xs"
          >
            <span className="text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#2F80ED] shrink-0" />
              <span>{item.step}</span>
            </span>
            <span className="font-mono text-[10px] text-[#7AB3FF]">{item.ok}</span>
          </div>
        ))}
      </div>

      {/* Elevated crisp white telemetry card overlapping top-left */}
      <div className="absolute -top-2 left-0 sm:-left-3 w-[250px] sm:w-[290px] rounded-xl bg-white text-[#0A1128] p-4 shadow-[0_24px_60px_rgba(0,0,0,0.5)] border border-slate-200">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-9 h-9 rounded-lg bg-[#0A1128] text-[#7AB3FF] flex items-center justify-center shrink-0">
            <Server className="w-4 h-4" />
          </div>
          <div>
            <div className="font-display font-bold text-sm leading-tight">Production Stack</div>
            <div className="font-mono text-[10px] text-slate-500">Terraform · Docker · K8s</div>
          </div>
        </div>
        <div className="flex items-end gap-1 h-9" aria-hidden="true">
          {[35, 62, 48, 84, 70, 52, 92, 66, 78, 45, 88, 60, 42, 74, 58, 80, 64, 90, 55, 72].map((h, i) => (
            <span
              key={i}
              className="flex-1 rounded-sm"
              style={{
                height: `${h}%`,
                backgroundColor: i < 11 ? '#2F80ED' : '#CBD5E1',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const AgentStorytellingSection: React.FC<AgentStorytellingSectionProps> = ({
  onStartProject,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoCycle, setAutoCycle] = useState(true);

  useEffect(() => {
    if (!autoCycle) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % STORIES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [autoCycle]);

  const scenes = [
    <SceneTriggers key="triggers" />,
    <SceneWorkflows key="workflows" />,
    <SceneRag key="rag" />,
    <SceneInfra key="infra" />,
  ];

  return (
    <section
      id="agents"
      className="relative py-20 lg:py-28 bg-[#0A1128] border-b border-white/[0.08] overflow-x-clip"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left interactive 4-row accordion */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-[2.65rem] text-white leading-[1.08] tracking-[-0.03em]">
              AI systems engineered for real operations
            </h2>

            <div className="divide-y divide-white/12 border-t border-b border-white/12">
              {STORIES.map((story, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <div key={story.id} className="relative">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveIdx(idx);
                        setAutoCycle(false);
                      }}
                      aria-expanded={isActive}
                      className="w-full text-left py-4 sm:py-5 transition-colors cursor-pointer group"
                    >
                      <span
                        className={`block font-display text-[1.05rem] sm:text-lg font-semibold leading-snug transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      >
                        {story.title}
                      </span>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <p className="text-sm text-slate-300 leading-relaxed pt-2.5 pr-2">
                              {story.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>

                    {/* Active subtle progress bar */}
                    {isActive && (
                      <span
                        key={`prog-${activeIdx}-${autoCycle}`}
                        className={`absolute bottom-0 left-0 h-[2px] w-full bg-[#2F80ED] ${
                          autoCycle ? 'accordion-progress-bar' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#7AB3FF] transition-colors pt-1 cursor-pointer group"
            >
              <span>Let’s build your system</span>
              <ArrowRight
                className="w-4 h-4 text-[#2F80ED] group-hover:translate-x-1 transition-transform"
                aria-hidden="true"
              />
            </button>
          </div>

          {/* Right animated orbital scene stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={STORIES[activeIdx].id}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.985 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                {scenes[activeIdx]}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
