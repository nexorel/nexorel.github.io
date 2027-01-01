import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  useEffect(() => {
    document.title = '404 — AI Solutions';
  }, []);

  return (
    <section className="pt-[140px] pb-24 bg-[#0A1128] min-h-[75vh] flex items-center">
      <div className="container-arch max-w-2xl space-y-6">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
          Error 404
        </span>
        <h1 className="font-display font-bold text-4xl sm:text-5xl text-white">
          Page not found.
        </h1>
        <p className="text-slate-300 leading-relaxed">
          The URL you requested does not match an active route on the AI Solutions site.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 h-11 px-5 rounded-md bg-[#1D68CC] hover:bg-[#2471D9] text-white text-sm font-semibold border border-[#2F80ED]/60 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return Home</span>
        </Link>
      </div>
    </section>
  );
};
