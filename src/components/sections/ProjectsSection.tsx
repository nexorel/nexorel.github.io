import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, ArrowRight } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS, ProjectCategory } from '../../data/projects';

export const ProjectsSection: React.FC = () => {
  const [category, setCategory] = useState<ProjectCategory>('All');

  const visible = useMemo(() => {
    if (category === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === category);
  }, [category]);

  return (
    <section
      id="work"
      className="py-20 lg:py-28 bg-[#0A1128] border-b border-white/10"
    >
      <div className="container-arch">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-4">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
              09 / Engineering Experiments & Demonstrations
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.12]">
              Verified Repositories & Technical Blueprints
            </h2>
            <p className="text-slate-300 leading-relaxed text-[15px]">
              Every item below links to a real, publicly inspectable GitHub repository.
              We do not fabricate client logos, testimonials, revenue figures, or case-study metrics.
            </p>
          </div>

          {/* Category filter pills */}
          <div
            className="flex flex-wrap gap-2"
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
                  className={`px-3 py-1.5 rounded-md font-mono text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1D68CC] border-[#2F80ED] text-white'
                      : 'bg-[#060B1A] border-white/12 text-slate-300 hover:text-white hover:border-white/30'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Repository grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {visible.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between rounded-xl border border-white/12 bg-[#060B1A] hover:border-[#2F80ED]/60 transition-colors p-6"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-[#0F1836] border border-white/12 text-[#7AB3FF]">
                    {project.label}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.category}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-bold text-xl text-white group-hover:text-[#7AB3FF] transition-colors">
                    <Link to={`/work/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="font-mono text-[11px] text-slate-400 mt-1 truncate">
                    {project.repoName}
                  </p>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#0A1128] border border-white/10 text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
                <Link
                  to={`/work/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white hover:text-[#7AB3FF] transition-colors"
                >
                  <span>Architecture Details</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#2F80ED]" aria-hidden="true" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
