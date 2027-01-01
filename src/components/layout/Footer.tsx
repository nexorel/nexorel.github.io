import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Mail, Github, ArrowUpRight, MapPin } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { COMPANY, NAV_LINKS } from '../../data/company';
import { CAPABILITIES } from '../../data/capabilities';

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
    <footer className="border-t border-white/10 bg-[#060B1A] text-slate-300">
      <div className="container-arch py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" aria-label="AI Solutions home">
              <BrandLogo />
            </Link>
            <p className="text-sm leading-relaxed text-slate-400 max-w-sm">
              {COMPANY.summary}
            </p>
            <div className="space-y-2.5 pt-2 text-sm">
              <div className="flex items-center gap-2.5 text-slate-300">
                <MapPin className="w-4 h-4 text-[#2F80ED] shrink-0" aria-hidden="true" />
                <span>{COMPANY.location} · Serving International Markets</span>
              </div>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2.5 text-slate-300 hover:text-white transition-colors w-fit"
              >
                <Mail className="w-4 h-4 text-[#2F80ED] shrink-0" aria-hidden="true" />
                <span>{COMPANY.email}</span>
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400 mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => jumpTo(e, link.href)}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={(e) => jumpTo(e, '#contact')}
                  className="text-slate-300 hover:text-white transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400 mb-4">
              Engineering Services
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {CAPABILITIES.map((cap) => (
                <li key={cap.id}>
                  <a
                    href="#capabilities"
                    onClick={(e) => jumpTo(e, '#capabilities')}
                    className="text-slate-300 hover:text-white transition-colors"
                  >
                    {cap.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Verified repositories */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.14em] text-slate-400 mb-4">
              Verified Code
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={COMPANY.githubPrimary}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-[#2F80ED]" aria-hidden="true" />
                  <span>GitHub Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.githubOrg}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
                >
                  <Github className="w-4 h-4 text-[#2F80ED]" aria-hidden="true" />
                  <span>Site Repository</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                </a>
              </li>
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-slate-400">
              Only verified engineering repositories and capabilities are listed. Zero fabricated partnerships or metrics.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <a
              href="#contact"
              onClick={(e) => jumpTo(e, '#contact')}
              className="hover:text-white transition-colors"
            >
              Start a Project
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
