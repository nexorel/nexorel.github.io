import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Check, Github, Shield } from 'lucide-react';
import { PROJECTS } from '../data/projects';

export const WorkDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  useEffect(() => {
    document.title = project
      ? `${project.title} — AI Solutions`
      : 'Project Not Found — AI Solutions';
  }, [project]);

  if (!project) {
    return (
      <section className="pt-[140px] pb-24 bg-[#0A1128] min-h-[70vh]">
        <div className="container-arch max-w-2xl space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AB3FF]">
            404 / Repository Not Found
          </span>
          <h1 className="font-display font-bold text-4xl text-white">
            Engineering blueprint not found.
          </h1>
          <p className="text-slate-300">
            The requested engineering demonstration does not exist or may have been moved.
          </p>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-sm font-semibold border border-[#2F80ED]/60"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Engineering Work</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pt-[124px] pb-24 bg-[#0A1128] bg-grid-blueprint min-h-[80vh]">
      <div className="container-arch max-w-4xl space-y-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4 text-[#2F80ED]" />
          <span>Back to Home</span>
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] px-2.5 py-1 rounded bg-[#0F1836] border border-[#2F80ED]/40 text-[#7AB3FF]">
              {project.label}
            </span>
            <span className="font-mono text-xs text-slate-400">
              {project.category}
            </span>
          </div>
          <h1 className="font-display font-bold text-3xl sm:text-5xl text-white leading-[1.08]">
            {project.title}
          </h1>
          <p className="font-mono text-xs text-slate-400">{project.repoName}</p>
          <p className="text-base sm:text-lg text-slate-200 leading-relaxed pt-2">
            {project.overview}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-sm font-semibold border border-[#2F80ED]/60 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>Inspect Repository on GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#0F1836] hover:bg-[#152147] text-white text-sm font-medium border border-white/15 transition-colors"
          >
            <span>Discuss a Similar Architecture</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-white/12 bg-[#060B1A] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AB3FF]">
              Engineering Problem
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              {project.problem}
            </p>
          </div>
          <div className="rounded-xl border border-white/12 bg-[#060B1A] p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[#7AB3FF]">
              Stack & Components
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 rounded bg-[#0A1128] border border-white/12 text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/12 bg-[#060B1A] p-6 sm:p-8 space-y-4">
          <h2 className="font-display font-bold text-2xl text-white">
            Architecture Breakdown
          </h2>
          <ul className="space-y-3">
            {project.architecture.map((line) => (
              <li key={line} className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed">
                <Check className="w-4 h-4 text-[#2F80ED] shrink-0 mt-1" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-white/12 bg-[#0F1836]/70 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-[#2F80ED]" />
            <h2 className="font-display font-bold text-xl text-white">
              Security & Operational Notes
            </h2>
          </div>
          <ul className="space-y-2.5">
            {project.securityNotes.map((note) => (
              <li key={note} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-[#2F80ED] mt-2 shrink-0" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
