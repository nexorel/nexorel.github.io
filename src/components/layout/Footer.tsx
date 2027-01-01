import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Github, MapPin } from 'lucide-react';
import { COMPANY } from '../../data/company';

export const Footer: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    if (location.pathname !== '/') {
      navigate(`/${href}`);
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070C1D] border-t border-white/10 text-slate-300 overflow-hidden">
      <div className="container-arch pt-16 lg:pt-20 pb-10">
        {/* 4 Clean Uppercase Columns matching reference footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-12">
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white font-semibold mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#capabilities" onClick={(e) => jumpTo(e, '#capabilities')} className="hover:text-white transition-colors">AI Agents &amp; LLMs</a></li>
              <li><a href="#capabilities" onClick={(e) => jumpTo(e, '#capabilities')} className="hover:text-white transition-colors">Process Automation</a></li>
              <li><a href="#capabilities" onClick={(e) => jumpTo(e, '#capabilities')} className="hover:text-white transition-colors">Custom Software</a></li>
              <li><a href="#capabilities" onClick={(e) => jumpTo(e, '#capabilities')} className="hover:text-white transition-colors">Cloud &amp; DevOps</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white font-semibold mb-4">
              Architecture
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#ecosystem" onClick={(e) => jumpTo(e, '#ecosystem')} className="hover:text-white transition-colors">Technology Ecosystem</a></li>
              <li><a href="#agents" onClick={(e) => jumpTo(e, '#agents')} className="hover:text-white transition-colors">Agent Workflows</a></li>
              <li><a href="#infrastructure" onClick={(e) => jumpTo(e, '#infrastructure')} className="hover:text-white transition-colors">Request Trace</a></li>
              <li><a href="#infrastructure" onClick={(e) => jumpTo(e, '#infrastructure')} className="hover:text-white transition-colors">AI Infra Stack</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white font-semibold mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#philosophy" onClick={(e) => jumpTo(e, '#philosophy')} className="hover:text-white transition-colors">The AI Solutions Difference</a></li>
              <li><a href="#approach" onClick={(e) => jumpTo(e, '#approach')} className="hover:text-white transition-colors">Our Approach</a></li>
              <li><a href="#contact" onClick={(e) => jumpTo(e, '#contact')} className="hover:text-white transition-colors">Start a Project</a></li>
              <li><Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-white font-semibold mb-4">
              Verified Code
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#work" onClick={(e) => jumpTo(e, '#work')} className="hover:text-white transition-colors">Engineering Blueprints</a></li>
              <li><a href={COMPANY.githubPrimary} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub Profile</a></li>
              <li><a href={COMPANY.githubOrg} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Site Repository</a></li>
              <li><a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors break-all">{COMPANY.email}</a></li>
            </ul>
          </div>
        </div>

        {/* Social / verified icon bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <MapPin className="w-4 h-4 text-[#2F80ED] shrink-0" aria-hidden="true" />
            <span>{COMPANY.location} · Serving Tunisia, Europe, US, Canada &amp; Global Teams</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={COMPANY.githubPrimary}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-white/15 bg-[#0A1128] flex items-center justify-center text-white hover:border-[#2F80ED] transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${COMPANY.email}`}
              aria-label="Email AI Solutions"
              className="w-9 h-9 rounded-full border border-white/15 bg-[#0A1128] flex items-center justify-center text-white hover:border-[#2F80ED] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Legal bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/sitemap.xml" className="hover:text-white transition-colors">
              Sitemap
            </a>
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <a href="#contact" onClick={(e) => jumpTo(e, '#contact')} className="hover:text-white transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>

      {/* Signature giant edge-to-edge cropped white wordmark (matching reference footer) */}
      <div
        className="select-none pointer-events-none w-full overflow-hidden leading-[0.76] text-center pt-4"
        aria-hidden="true"
      >
        <span className="inline-block font-display font-bold tracking-[-0.05em] text-white text-[18vw] sm:text-[15.5vw] lg:text-[14.2vw] whitespace-nowrap -mb-[0.16em]">
          AI Solutions
        </span>
      </div>
    </footer>
  );
};
