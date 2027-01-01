import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Code2 } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, ProjectCategory } from '../../data/projects';

interface WorkBentoSectionProps {
  onStartProject: () => void;
}

export const WorkBentoSection: React.FC<WorkBentoSectionProps> = ({
  onStartProject,
}) => {
  const [category, setCategory] = useState<ProjectCategory>('All');

  const visible = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section
      id="work"
      className="py-16 lg:py-24 bg-[#F1F3F8] text-[#0A1128] border-t border-slate-200/80"
    >
      <div className="container-arch">
        {/* Heading matching reference light showcase */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-[#0A1128] leading-[1.08] tracking-[-0.03em]">
            Verified engineering work you can inspect
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Every card links to a real, publicly inspectable GitHub repository. Zero
            fabricated client logos, fake testimonials, or invented percentage claims.
          </p>

          <div
            className="pt-2 flex flex-wrap items-center justify-center gap-2"
            role="group"
            aria-label="Filter engineering demonstrations by category"
          >
            {PROJECT_CATEGORIES.map((cat) => {
              const active = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={active}
                  className={`px-3.5 py-1.5 rounded-full font-mono text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0A1128] text-white'
                      : 'bg-white text-slate-700 border border-slate-300/80 hover:border-[#2F80ED]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid matching reference masonry cadence */}
        {category === 'All' ? (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Left tall deep-navy repository card */}
            <article className="md:col-span-4 rounded-2xl bg-gradient-to-br from-[#0F2456] via-[#0A1128] to-[#060B1A] text-white p-7 flex flex-col justify-between min-h-[340px] shadow-[0_20px_48px_-22px_rgba(10,17,40,0.5)]">
              <div className="space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7AB3FF]">
                  {PROJECTS[0].label}
                </span>
                <h3 className="font-display font-bold text-2xl leading-tight">
                  <Link to={`/work/${PROJECTS[0].slug}`} className="hover:text-[#7AB3FF] transition-colors">
                    {PROJECTS[0].title}
                  </Link>
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {PROJECTS[0].summary}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs">
                <Link to={`/work/${PROJECTS[0].slug}`} className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#7AB3FF]">
                  <span>Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a href={PROJECTS[0].githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-slate-300 hover:text-white">
                  <Github className="w-3.5 h-3.5 text-[#7AB3FF]" />
                  <span>Repo</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </article>

            {/* Center stacked dark architectural callout tiles (honest engineering concepts, NO fake metrics) */}
            <div className="md:col-span-4 grid grid-rows-2 gap-5">
              <div className="rounded-2xl bg-[#0A1128] text-white p-6 flex flex-col items-center justify-center text-center shadow-[0_20px_48px_-22px_rgba(10,17,40,0.45)]">
                <div className="font-display font-bold text-4xl sm:text-5xl text-[#2F80ED] tracking-[-0.03em]">
                  RAG
                </div>
                <p className="text-sm font-medium text-white mt-2">
                  Context-grounded LLM retrieval
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-1">
                  PostgreSQL · Vector Embeddings · Citations
                </p>
              </div>

              <div className="rounded-2xl bg-[#0A1128] text-white p-6 flex flex-col items-center justify-center text-center shadow-[0_20px_48px_-22px_rgba(10,17,40,0.45)]">
                <div className="font-display font-bold text-4xl sm:text-5xl text-[#2F80ED] tracking-[-0.03em]">
                  IaC
                </div>
                <p className="text-sm font-medium text-white mt-2">
                  Reproducible cloud &amp; containers
                </p>
                <p className="font-mono text-[11px] text-slate-400 mt-1">
                  Terraform · Docker · Kubernetes · CI/CD
                </p>
              </div>
            </div>

            {/* Right tall dark card */}
            <article className="md:col-span-4 rounded-2xl bg-gradient-to-bl from-[#0E204C] via-[#0A1128] to-[#060B1A] text-white p-7 flex flex-col justify-between min-h-[340px] shadow-[0_20px_48px_-22px_rgba(10,17,40,0.5)]">
              <div className="space-y-4">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#7AB3FF]">
                  {PROJECTS[3].label}
                </span>
                <h3 className="font-display font-bold text-2xl leading-tight">
                  <Link to={`/work/${PROJECTS[3].slug}`} className="hover:text-[#7AB3FF] transition-colors">
                    {PROJECTS[3].title}
                  </Link>
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {PROJECTS[3].summary}
                </p>
              </div>
              <div className="pt-6 border-t border-white/10 flex items-center justify-between text-xs">
                <Link to={`/work/${PROJECTS[3].slug}`} className="inline-flex items-center gap-1 font-semibold text-white hover:text-[#7AB3FF]">
                  <span>Architecture</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <a href={PROJECTS[3].githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-slate-300 hover:text-white">
                  <Github className="w-3.5 h-3.5 text-[#7AB3FF]" />
                  <span>Repo</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>
            </article>

            {/* Bottom crisp white repository row covering remaining 6 real repos */}
            {PROJECTS.filter((_, i) => i !== 0 && i !== 3).map((project) => (
              <article
                key={project.slug}
                className="md:col-span-4 rounded-2xl bg-white border border-slate-200/90 hover:border-[#2F80ED]/60 transition-colors p-6 flex flex-col justify-between shadow-[0_10px_28px_-18px_rgba(10,17,40,0.16)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1D68CC]">
                      <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.category}
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      {project.label.split(' ')[0]}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0A1128] leading-snug">
                    <Link to={`/work/${project.slug}`} className="hover:text-[#1D68CC] transition-colors">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0A1128] hover:text-[#1D68CC]"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-slate-600 hover:text-[#0A1128]"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visible.map((project) => (
              <article
                key={project.slug}
                className="rounded-2xl bg-white border border-slate-200/90 hover:border-[#2F80ED]/60 transition-colors p-6 flex flex-col justify-between shadow-[0_10px_28px_-18px_rgba(10,17,40,0.16)]"
              >
                <div className="space-y-3">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#1D68CC]">
                    {project.label}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#0A1128]">
                    <Link to={`/work/${project.slug}`} className="hover:text-[#1D68CC]">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{project.summary}</p>
                </div>
                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <Link to={`/work/${project.slug}`} className="inline-flex items-center gap-1 font-semibold text-[#0A1128] hover:text-[#1D68CC]">
                    <span>Architecture Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-mono text-slate-600 hover:text-[#0A1128]">
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Centered dark pill CTA (matching reference) */}
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onStartProject}
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-[#0A1128] hover:bg-[#152147] text-white text-sm font-semibold shadow-[0_14px_30px_-10px_rgba(10,17,40,0.45)] transition-all cursor-pointer"
          >
            <span>Discuss your project</span>
          </button>
        </div>
      </div>
    </section>
  );
};
