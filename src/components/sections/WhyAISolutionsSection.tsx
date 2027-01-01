import React from 'react';
import { Globe2, Users } from 'lucide-react';
import { COMPANY, PRINCIPLES, TARGET_AUDIENCES } from '../../data/company';

export const WhyAISolutionsSection: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="py-20 lg:py-28 bg-[#0A1128] border-b border-white/10"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Editorial lead */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-[104px]">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
              07 / Why AI Solutions
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.12]">
              Built on Engineering Discipline, Not Marketing Hype.
            </h2>
            <p className="text-slate-300 leading-relaxed text-[15px]">
              We believe businesses adopt AI successfully when it is treated as software
              and infrastructure engineering—grounded in real constraints, clean code, and
              honest expectations.
            </p>

            {/* Target customers & markets */}
            <div className="rounded-xl border border-white/12 bg-[#060B1A] p-5 space-y-5">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-3">
                  <Users className="w-3.5 h-3.5 text-[#2F80ED]" aria-hidden="true" />
                  <span>Who We Work With</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TARGET_AUDIENCES.map((aud) => (
                    <span
                      key={aud}
                      className="text-xs px-2.5 py-1 rounded border border-white/12 bg-[#0A1128] text-slate-200"
                    >
                      {aud}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400 mb-3">
                  <Globe2 className="w-3.5 h-3.5 text-[#2F80ED]" aria-hidden="true" />
                  <span>Target Markets</span>
                </div>
                <p className="text-sm text-slate-200">
                  {COMPANY.markets.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Swiss-grid editorial principles list */}
          <div className="lg:col-span-7 divide-y divide-white/10 border-t border-b border-white/10">
            {PRINCIPLES.map((p) => (
              <article
                key={p.code}
                className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-start"
              >
                <div className="sm:col-span-2 font-mono text-sm font-semibold text-[#2F80ED] pt-1">
                  {p.code}
                </div>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                    {p.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                    {p.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {p.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
