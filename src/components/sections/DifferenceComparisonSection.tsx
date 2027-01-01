import React from 'react';
import {
  Workflow,
  Cpu,
  Layers,
  Server,
  ShieldCheck,
  TrendingUp,
  X,
  Check,
} from 'lucide-react';

const COMPARISON_ROWS = [
  {
    label: 'Workflow Execution',
    icon: Workflow,
    before: 'Manual copy-pasting across disconnected tools',
    after: 'Automated n8n & API orchestration with retries',
  },
  {
    label: 'AI Reliability',
    icon: Cpu,
    before: 'Fragile chat prompts without schema validation',
    after: 'RAG-grounded outputs with strict JSON contracts',
  },
  {
    label: 'System Integration',
    icon: Layers,
    before: 'Isolated CRMs, spreadsheets & legacy scripts',
    after: 'Typed REST APIs unifying data & internal tools',
  },
  {
    label: 'Infrastructure',
    icon: Server,
    before: 'Manual server edits with environment drift',
    after: 'Docker, Kubernetes, Terraform IaC & CI/CD gates',
  },
  {
    label: 'Security Posture',
    icon: ShieldCheck,
    before: 'Shared keys, open ports & missing audit logs',
    after: 'RBAC, hardened Linux baselines & least privilege',
  },
  {
    label: 'Long-Term Scale',
    icon: TrendingUp,
    before: 'Brittle prototypes hard to debug or extend',
    after: 'Modular, observable systems designed to evolve',
  },
];

export const DifferenceComparisonSection: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="relative py-20 lg:py-28 bg-ambient-dark text-white overflow-x-clip border-b border-white/[0.08]"
    >
      <div className="container-arch">
        {/* Centered header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#7AB3FF]">
            The AI Solutions Difference
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08] tracking-[-0.03em]">
            From fragmented manual work to an engineered AI system that scales
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Disconnected tools, manual handoffs, and fragile prototypes slow teams down.
            We treat AI and automation as serious software and infrastructure engineering.
          </p>
        </div>

        {/* Sculpted comparison table */}
        <div className="max-w-5xl mx-auto overflow-x-auto">
          <div className="min-w-[640px] grid grid-cols-12 items-stretch">
            {/* Header row */}
            <div className="col-span-3" />
            <div className="col-span-4 px-5 py-6 text-center font-display font-semibold text-lg text-slate-200 border-t border-l border-white/10 rounded-tl-2xl bg-[#0A1128]/50">
              Ad-Hoc &amp; Manual Setup
            </div>
            <div className="col-span-5 px-5 py-6 text-center font-display font-bold text-lg text-white border border-[#2F80ED]/45 rounded-t-2xl bg-gradient-to-b from-[#152147] to-[#0A1128] flex items-center justify-center gap-2.5 shadow-[0_-12px_40px_-20px_rgba(47,128,237,0.45)]">
              <img
                src="/brand/ai-solutions-mark.webp"
                alt=""
                width="24"
                height="24"
                className="w-6 h-6 rounded-md object-cover border border-[#2F80ED]/40"
              />
              <span>With AI Solutions</span>
            </div>

            {/* Body rows */}
            {COMPARISON_ROWS.map((row, idx) => {
              const Icon = row.icon;
              const isLast = idx === COMPARISON_ROWS.length - 1;
              return (
                <React.Fragment key={row.label}>
                  <div
                    className={`col-span-3 px-4 py-5 flex items-center gap-3 text-sm text-slate-300 border-t border-white/10 ${
                      isLast ? 'border-b border-transparent' : ''
                    }`}
                  >
                    <Icon className="w-4 h-4 text-[#7AB3FF] shrink-0" aria-hidden="true" />
                    <span className="font-medium">{row.label}</span>
                  </div>

                  <div
                    className={`col-span-4 px-5 py-5 flex items-start gap-2.5 text-sm text-slate-300 border-t border-l border-white/10 bg-[#0A1128]/45 ${
                      isLast ? 'border-b rounded-bl-2xl' : ''
                    }`}
                  >
                    <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.before}</span>
                  </div>

                  <div
                    className={`col-span-5 px-5 py-5 flex items-start gap-2.5 text-sm font-medium text-white border-t border-l border-r border-[#2F80ED]/35 bg-[#0F1836]/80 ${
                      isLast ? 'border-b rounded-b-2xl border-b-[#2F80ED]/45' : ''
                    }`}
                  >
                    <Check className="w-4 h-4 text-[#2F80ED] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{row.after}</span>
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
