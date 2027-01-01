import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { BrandLogo } from '../brand/BrandLogo';
import { NAV_LINKS } from '../../data/company';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
            ? 'bg-[#0A1128] border-b border-white/10'
            : 'bg-[#0A1128]/80 backdrop-blur-sm border-b border-white/5'
        }`}
      >
        <div className="container-arch h-[72px] flex items-center justify-between gap-6">
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="rounded-md focus-visible:outline-[#2F80ED]"
            aria-label="AI Solutions home"
          >
            <BrandLogo />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="px-3.5 py-2 text-sm font-medium text-slate-300 hover:text-white rounded-md transition-colors hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-sm font-semibold border border-[#2F80ED]/60 transition-colors"
            >
              <span>Let’s Build</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 bg-[#0F1836] text-white hover:border-[#2F80ED]/60 transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer rendered outside <header> so backdrop-filter never clips fixed positioning */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-[49] bg-[#0A1128] border-t border-white/10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <nav className="container-arch py-8 flex flex-col gap-1">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchorClick(e, item.href)}
                className="flex items-center justify-between py-4 px-2 border-b border-white/10 text-lg font-display font-medium text-white hover:text-[#2F80ED] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-slate-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => handleAnchorClick(e, '#contact')}
              className="mt-8 inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white font-semibold border border-[#2F80ED]/60 transition-colors"
            >
              <span>Let’s Build Something</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </>
  );
};
