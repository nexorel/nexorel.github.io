import React, { useMemo, useState } from 'react';
import {
  RAIL_COLUMNS,
  TECH_CATEGORIES,
  TECHNOLOGIES,
  TechCategory,
  TechItem,
} from '../../data/technologies';
import { TechIcon } from '../brand/TechIcons';

export const TechnologyEcosystem: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<TechCategory>('All');
  const [selectedTech, setSelectedTech] = useState<TechItem>(TECHNOLOGIES[2]); // OpenAI

  const filteredTech = useMemo(() => {
    if (activeCategory === 'All') return TECHNOLOGIES;
    return TECHNOLOGIES.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const rowA = TECHNOLOGIES.slice(0, 10);
  const rowB = TECHNOLOGIES.slice(10);

  return (
    <section
      id="ecosystem"
      className="py-20 lg:py-28 bg-[#060B1A] border-b border-white/10"
    >
      <div className="container-arch">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left editorial column + active inspector */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#7AB3FF]">
              02 / Technologies & Ecosystem
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-[1.12]">
              Engineering Across the Modern Technology Stack
            </h2>
            <p className="text-slate-300 leading-relaxed text-[15px]">
              Modern intelligent systems rarely rely on a single model or framework.
              We architect across AI runtimes, automation engines, relational and vector
              databases, containers, and cloud observability.
            </p>

            {/* Category filters */}
            <div
              className="flex flex-wrap gap-2 pt-1"
              role="group"
              aria-label="Filter technologies by category"
            >
              {TECH_CATEGORIES.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      const first =
                        category === 'All'
                          ? TECHNOLOGIES[0]
                          : TECHNOLOGIES.find((t) => t.category === category);
                      if (first) setSelectedTech(first);
                    }}
                    aria-pressed={isActive}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors border cursor-pointer ${
                      isActive
                        ? 'bg-[#1D68CC] border-[#2F80ED] text-white'
                        : 'bg-[#0A1128] border-white/12 text-slate-300 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Selected technology inspector */}
            <div className="rounded-lg border border-white/12 bg-[#0A1128] p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-[#0F1836] border border-[#2F80ED]/40 flex items-center justify-center text-white">
                    <TechIcon id={selectedTech.id} className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-base font-display font-semibold text-white">
                      {selectedTech.name}
                    </div>
                    <div className="font-mono text-[11px] text-[#7AB3FF]">
                      {selectedTech.role}
                    </div>
                  </div>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400 border border-white/10 px-2 py-1 rounded">
                  {selectedTech.category}
                </span>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                {selectedTech.usage}
              </p>
            </div>

            <p className="text-xs leading-relaxed text-slate-400 border-l-2 border-[#2F80ED]/50 pl-3">
              Technology names and marks represent engineering tools and ecosystems we
              build with or architect for—not commercial partnerships, endorsements,
              investors, or certifications.
            </p>
          </div>

          {/* Right column: Desktop opposite-direction vertical rails */}
          <div className="lg:col-span-7">
            {activeCategory === 'All' ? (
              <>
                {/* Desktop: 3-column opposite-direction infinite vertical scrolling rails */}
                <div className="hidden md:grid grid-cols-3 gap-4 h-[500px] overflow-hidden mask-fade-y rail-viewport">
                  {RAIL_COLUMNS.map((col, colIdx) => {
                    const isDown = colIdx === 1;
                    const duration = colIdx === 0 ? '34s' : colIdx === 1 ? '38s' : '30s';
                    const doubled = [...col, ...col];
                    return (
                      <div key={colIdx} className="relative overflow-hidden h-full">
                        <div
                          className={isDown ? 'rail-track-down gap-3.5 pb-3.5' : 'rail-track-up gap-3.5 pb-3.5'}
                          style={{ '--rail-duration': duration } as React.CSSProperties}
                        >
                          {doubled.map((item, idx) => {
                            const isSelected = selectedTech.id === item.id;
                            return (
                              <button
                                key={`${item.id}-${idx}`}
                                type="button"
                                onMouseEnter={() => setSelectedTech(item)}
                                onFocus={() => setSelectedTech(item)}
                                onClick={() => setSelectedTech(item)}
                                className={`w-full text-left rounded-lg border px-4 py-4 transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#152147] border-[#2F80ED] text-white'
                                    : 'bg-[#0A1128] border-white/10 text-slate-200 hover:border-white/30'
                                }`}
                              >
                                <div className="flex items-center justify-between mb-3">
                                  <span className="text-white">
                                    <TechIcon id={item.id} className="w-5 h-5" />
                                  </span>
                                  <span className="font-mono text-[10px] text-slate-400">
                                    {item.category.split(' ')[0]}
                                  </span>
                                </div>
                                <div className="font-display font-semibold text-sm text-white">
                                  {item.name}
                                </div>
                                <div className="text-xs text-slate-400 mt-0.5 leading-snug">
                                  {item.role}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Mobile: Dual opposite-direction horizontal marquees */}
                <div className="md:hidden space-y-3 overflow-hidden mask-fade-x ticker-viewport">
                  <div className="ticker-track-left gap-3">
                    {[...rowA, ...rowA].map((item, idx) => (
                      <button
                        key={`m-a-${item.id}-${idx}`}
                        type="button"
                        onClick={() => setSelectedTech(item)}
                        className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border shrink-0 transition-colors ${
                          selectedTech.id === item.id
                            ? 'bg-[#152147] border-[#2F80ED] text-white'
                            : 'bg-[#0A1128] border-white/12 text-slate-200'
                        }`}
                      >
                        <TechIcon id={item.id} className="w-4 h-4 text-white" />
                        <span className="text-xs font-medium whitespace-nowrap">
                          {item.name}
                        </span>
                      </button>
                    ))}
                  </div>
                  <div className="ticker-track-right gap-3">
                    {[...rowB, ...rowB].map((item, idx) => (
                      <button
                        key={`m-b-${item.id}-${idx}`}
                        type="button"
                        onClick={() => setSelectedTech(item)}
                        className={`inline-flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border shrink-0 transition-colors ${
                          selectedTech.id === item.id
                            ? 'bg-[#152147] border-[#2F80ED] text-white'
                            : 'bg-[#0A1128] border-white/12 text-slate-200'
                        }`}
                      >
                        <TechIcon id={item.id} className="w-4 h-4 text-white" />
                        <span className="text-xs font-medium whitespace-nowrap">
                          {item.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              /* Filtered static engineering matrix */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredTech.map((item) => {
                  const isSelected = selectedTech.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedTech(item)}
                      className={`text-left rounded-lg border p-5 transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#152147] border-[#2F80ED]'
                          : 'bg-[#0A1128] border-white/12 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="w-9 h-9 rounded-md bg-[#0F1836] border border-white/10 flex items-center justify-center text-white">
                          <TechIcon id={item.id} className="w-5 h-5" />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#7AB3FF]">
                          {item.role}
                        </span>
                      </div>
                      <div className="font-display font-semibold text-white">
                        {item.name}
                      </div>
                      <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                        {item.usage}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
