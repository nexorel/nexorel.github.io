import React, { useEffect } from 'react';
import { X, ArrowRight, Rocket, Building2, Cpu, Layers } from 'lucide-react';

interface SolutionSelectorModalProps {
  open: boolean;
  onClose: () => void;
  onSelect: (serviceValue: string) => void;
}

const SEGMENTS = [
  {
    id: 'startups',
    title: 'Startups & MVPs',
    subtitle: 'Product Builds · AI Prototypes',
    serviceValue: 'Custom Software Engineering',
    icon: Rocket,
    accent: 'from-[#2F80ED]/35 via-[#0F1836] to-[#060B1A]',
  },
  {
    id: 'smes',
    title: 'SMEs & Operations',
    subtitle: 'n8n Automation · CRM Sync',
    serviceValue: 'Business Process Automation',
    icon: Building2,
    accent: 'from-[#60A5FA]/30 via-[#0F1836] to-[#060B1A]',
  },
  {
    id: 'ai-teams',
    title: 'AI & Data Teams',
    subtitle: 'AI Agents · LLM & RAG',
    serviceValue: 'AI Solutions & AI Agents',
    icon: Cpu,
    accent: 'from-[#2F80ED]/40 via-[#0F1836] to-[#060B1A]',
  },
  {
    id: 'enterprise',
    title: 'Enterprise Systems',
    subtitle: 'Cloud · Kubernetes · APIs',
    serviceValue: 'Cloud Infrastructure & DevOps',
    icon: Layers,
    accent: 'from-[#3B82F6]/30 via-[#0F1836] to-[#060B1A]',
  },
];

export const SolutionSelectorModal: React.FC<SolutionSelectorModalProps> = ({
  open,
  onClose,
  onSelect,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-[#030612]/80 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="selector-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#0B1226] p-6 sm:p-10 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-end gap-4 mb-4">
          <span className="text-xs text-slate-400 hidden sm:inline">
            Tailor your project scope
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close selector modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 bg-[#060B1A] text-slate-300 hover:text-white hover:border-[#2F80ED] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-center max-w-xl mx-auto space-y-2.5 mb-8">
          <h2
            id="selector-modal-title"
            className="font-display font-bold text-2xl sm:text-4xl text-white tracking-[-0.025em] leading-[1.12]"
          >
            We engineer AI systems specifically for teams like yours
          </h2>
          <p className="text-sm text-slate-300">
            Choose your focus area and we’ll pre-fill your project inquiry below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {SEGMENTS.map((seg) => {
            const Icon = seg.icon;
            return (
              <button
                key={seg.id}
                type="button"
                onClick={() => {
                  onSelect(seg.serviceValue);
                  onClose();
                }}
                className={`group relative h-44 sm:h-52 rounded-xl border border-white/12 hover:border-[#2F80ED] bg-gradient-to-br ${seg.accent} p-5 text-left flex flex-col justify-between overflow-hidden transition-all cursor-pointer`}
              >
                <div className="w-10 h-10 rounded-lg bg-[#0A1128]/90 border border-white/15 flex items-center justify-center text-[#7AB3FF] group-hover:border-[#2F80ED] group-hover:text-white transition-colors">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex items-end justify-between gap-2">
                  <div>
                    <div className="font-display font-bold text-lg text-white leading-tight">
                      {seg.title}
                    </div>
                    <div className="font-mono text-[10px] text-slate-300 mt-1.5">
                      {seg.subtitle}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-7 flex justify-end">
          <button
            type="button"
            onClick={() => {
              onSelect('AI Consulting & Implementation');
              onClose();
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#7AB3FF] transition-colors cursor-pointer"
          >
            <span>I have a custom technical scope</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
