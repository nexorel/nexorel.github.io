import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight, Sparkles } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { COMPANY } from '../../data/company';

interface NavbarProps {
  onOpenSelector?: () => void;
}

const HEADER_LINKS = [
  { label: 'AI Agents', href: '#agents', icon: true },
  { label: 'Solutions', href: '#capabilities' },
  { label: 'Work', href: '#work' },
  { label: 'Approach', href: '#approach' },
  { label: 'Architecture', href: '#infrastructure' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenSelector }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
          scrolled || menuOpen
            ? 'bg-[#070C1D]/96 backdrop-blur-md border-b border-white/10'
            : 'bg-[#070C1D]/78 backdrop-blur-sm border-b border-white/[0.07]'
        }`}
      >
        {/* Sleek top announcement ribbon */}
        {showBanner && (
          <div className="relative border-b border-white/[0.08] bg-gradient-to-r from-[#070C1D] via-[#0F1E45] to-[#070C1D]">
            <div className="container-arch h-9 flex items-center justify-center gap-3 text-[11px] sm:text-xs pr-8">
              <span className="font-semibold text-white truncate">
                AI Agents, Automation &amp; Cloud Engineering
              </span>
              <span className="hidden md:inline text-slate-300">
                Built for real business operations.
              </span>
              <a
                href="#work"
                onClick={(e) => handleAnchorClick(e, '#work')}
                className="inline-flex items-center gap-1 text-[#7AB3FF] hover:text-white font-medium border-b border-[#2F80ED]/60 pb-px whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Inspect work</span>
                <ArrowRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss announcement"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Primary navigation bar */}
        <div className="container-arch h-[68px] flex items-center justify-between gap-4">
          <div className="flex items-center gap-7 min-w-0">
            <Link
              to="/"
              onClick={() => {
                setMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-md focus-visible:outline-[#2F80ED] shrink-0"
              aria-label="AI Solutions home"
            >
              <BrandLogo />
            </Link>

            <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
              {HEADER_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-slate-200 hover:text-white rounded-full hover:bg-white/[0.06] transition-colors whitespace-nowrap"
                >
                  {item.icon && (
                    <Sparkles className="w-3.5 h-3.5 text-[#2F80ED]" aria-hidden="true" />
                  )}
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Right actions: direct email + white pill CTA + selector outline pill */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${COMPANY.email}`}
              className="hidden xl:inline text-xs font-mono text-[#7AB3FF] hover:text-white transition-colors mr-1"
            >
              {COMPANY.email}
            </a>
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="inline-flex items-center justify-center h-9 px-4.5 rounded-full bg-white hover:bg-slate-100 text-[#0A1128] text-[13px] font-semibold transition-colors whitespace-nowrap"
            >
              Start a Project
            </a>
            {onOpenSelector && (
              <button
                type="button"
                onClick={onOpenSelector}
                className="inline-flex items-center justify-center h-9 px-4 rounded-full border border-white/25 hover:border-white/55 text-white text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                Find Your Fit
              </button>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-[#0F1836] text-white hover:border-[#2F80ED]/60 transition-colors shrink-0"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer rendered outside <header> so backdrop-filter never clips fixed positioning */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className={`lg:hidden fixed inset-x-0 bottom-0 z-[49] bg-[#070C1D] border-t border-white/10 overflow-y-auto ${
            showBanner ? 'top-[104px]' : 'top-[68px]'
          }`}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="container-arch py-8 flex flex-col gap-1">
            {HEADER_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="flex items-center justify-between py-4 px-2 border-b border-white/10 text-lg font-display font-medium text-white hover:text-[#7AB3FF] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-slate-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
            <div className="mt-8 flex flex-col gap-3">
              <a
                href="#contact"
                onClick={(e) => handleAnchorClick(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-full bg-white text-[#0A1128] font-semibold"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              {onOpenSelector && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenSelector();
                  }}
                  className="inline-flex items-center justify-center h-12 px-5 rounded-full border border-white/25 text-white font-medium cursor-pointer"
                >
                  Find Your Fit
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
