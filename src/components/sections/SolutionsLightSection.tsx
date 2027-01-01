import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CAPABILITIES, SchematicId } from '../../data/capabilities';
import { CapabilitySchematic } from '../visuals/CapabilitySchematic';

interface SolutionsLightSectionProps {
  onSelectServiceForContact: (serviceValue: string) => void;
}

interface PillarCard {
  id: SchematicId;
  title: string;
  tagline: string;
  serviceValue: string;
  accent: string;
}

const PILLARS: PillarCard[] = [
  {
    id: 'ai-agents',
    title: 'AI Agents & LLMs',
    tagline: 'Tool-calling agents, RAG pipelines & local Ollama runtimes',
    serviceValue: 'AI Solutions & AI Agents',
    accent: 'bg-[#2F80ED]',
  },
  {
    id: 'business-automation',
    title: 'Process Automation',
    tagline: 'n8n orchestrations, PDF parsing & multi-system sync',
    serviceValue: 'Business Process Automation',
    accent: 'bg-[#60A5FA]',
  },
  {
    id: 'software-engineering',
    title: 'Software & APIs',
    tagline: 'Custom web platforms, hardened REST APIs & PostgreSQL',
    serviceValue: 'Custom Software Engineering',
    accent: 'bg-[#3B82F6]',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud & AI Infra',
    tagline: 'Docker, Kubernetes, Terraform IaC & model serving',
    serviceValue: 'Cloud Infrastructure & DevOps',
    accent: 'bg-[#2F80ED]',
  },
];

export const SolutionsLightSection: React.FC<SolutionsLightSectionProps> = ({
  onSelectServiceForContact,
}) => {
  const [selectedCapId, setSelectedCapId] = useState<SchematicId>('ai-engineering');
  const activeCap = CAPABILITIES.find((c) => c.id === selectedCapId) ?? CAPABILITIES[0];

  return (
    <section
      id="capabilities"
      className="py-20 lg:py-28 bg-[#F1F3F8] text-[#0A1128]"
    >
      <div className="container-arch">
        {/* Centered display heading */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-12 lg:mb-14">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0A1128] leading-[1.08] tracking-[-0.03em]">
            AI built for your stack. Designed to scale.
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Every organization has its own operational workflows. Explore how our four
            core engineering pillars fit together to automate work and ship reliable software.
          </p>
        </div>

        {/* 4 sculpted tall cards (matching reference rhythm) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectServiceForContact(pillar.serviceValue)}
              className="group text-left rounded-2xl overflow-hidden bg-[#0A1128] border border-[#0A1128] shadow-[0_18px_40px_-18px_rgba(10,17,40,0.45)] hover:-translate-y-1 transition-transform duration-200 cursor-pointer flex flex-col"
            >
              {/* Dark sculpted card top */}
              <div className="px-5 pt-5 pb-4 flex flex-col gap-3">
                <h3 className="font-display font-bold text-xl text-white leading-tight">
                  {pillar.title}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBD5E1] group-hover:text-white transition-colors ml-auto">
                  <span>Discuss</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#2F80ED] group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              {/* Signature electric-blue accent seam */}
              <span className={`h-[3px] w-full ${pillar.accent}`} aria-hidden="true" />

              {/* Dark architectural schematic preview stage */}
              <div className="flex-1 bg-gradient-to-b from-[#0F1836] to-[#060B1A] p-4 flex flex-col justify-between gap-4">
                <div className="rounded-lg border border-white/10 bg-[#060B1A]/90 p-2 bg-dots-subtle">
                  <CapabilitySchematic id={pillar.id} />
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {pillar.tagline}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Interactive full 8-capability directory on crisp white card */}
        <div className="mt-14 rounded-2xl bg-white border border-slate-200/90 shadow-[0_12px_36px_-20px_rgba(10,17,40,0.18)] p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-200">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#1D68CC]">
                All 8 Engineering Capabilities
              </span>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[#0A1128] mt-1">
                Inspect deliverables across our full scope
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="All 8 engineering capabilities">
              {CAPABILITIES.map((cap) => {
                const active = cap.id === selectedCapId;
                return (
                  <button
                    key={cap.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCapId(cap.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#0A1128] text-white'
                        : 'bg-[#F1F3F8] text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {cap.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[#2F80ED]/10 text-[#1D68CC] font-semibold">
                  {activeCap.code}
                </span>
                <h4 className="font-display font-bold text-2xl text-[#0A1128]">
                  {activeCap.title}
                </h4>
              </div>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {activeCap.description}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed border-l-2 border-[#2F80ED] pl-3">
                <strong className="text-[#0A1128]">Problem addressed:</strong>{' '}
                {activeCap.problemSolved}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {activeCap.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-[#1D68CC] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => onSelectServiceForContact(activeCap.contactValue)}
                className="mt-2 inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[#0A1128] hover:bg-[#152147] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{activeCap.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#7AB3FF]" />
              </button>
            </div>

            <div className="lg:col-span-5 rounded-xl bg-[#0A1128] p-4 border border-slate-200 bg-dots-subtle">
              <CapabilitySchematic id={activeCap.id} />
              <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-1.5">
                {activeCap.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] px-2 py-0.5 rounded bg-white/10 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
