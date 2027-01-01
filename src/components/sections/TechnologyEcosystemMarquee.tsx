import React, { useState } from 'react';
import {
  ECOSYSTEM_CATEGORIES,
  ECOSYSTEM_ROW_1,
  ECOSYSTEM_ROW_2,
  EcosystemCategory,
  EcosystemItem,
} from '../../data/ecosystemMarquee';
import { EcosystemLogo } from '../brand/EcosystemLogos';

interface MarqueeCardProps {
  item: EcosystemItem;
  dimmed: boolean;
  highlighted: boolean;
}

const MarqueeCard: React.FC<MarqueeCardProps> = React.memo(
  ({ item, dimmed, highlighted }) => (
    <div
      className={`group flex items-center gap-3 h-[54px] sm:h-[60px] px-4 sm:px-5 rounded-lg border shrink-0 select-none transition-[border-color,background-color,opacity] duration-200 ${
        highlighted
          ? 'bg-[#152147] border-[#2F80ED] text-white opacity-100'
          : dimmed
            ? 'bg-[#0A1128]/55 border-white/[0.06] text-slate-400 opacity-35'
            : 'bg-[#0A1128]/90 border-white/10 hover:border-[#2F80ED]/55 hover:bg-[#0F1836] text-slate-100 opacity-100'
      }`}
    >
      <span
        className={`shrink-0 transition-colors duration-200 ${
          highlighted
            ? 'text-white'
            : dimmed
              ? 'text-slate-500'
              : 'text-slate-200 group-hover:text-white'
        }`}
      >
        <EcosystemLogo id={item.id} className="w-[19px] h-[19px] sm:w-[21px] sm:h-[21px]" />
      </span>
      <span className="font-display text-[13px] sm:text-sm font-medium whitespace-nowrap tracking-[-0.01em]">
        {item.name}
      </span>
    </div>
  ),
);

MarqueeCard.displayName = 'MarqueeCard';

interface MarqueeLaneProps {
  items: EcosystemItem[];
  activeCategory: EcosystemCategory;
  durationSec: number;
  label: string;
}

const MarqueeLane: React.FC<MarqueeLaneProps> = ({
  items,
  activeCategory,
  durationSec,
  label,
}) => {
  const renderGroup = (isDuplicate: boolean) => (
    <div
      className={`technology-marquee-group${isDuplicate ? ' technology-marquee-duplicate' : ''}`}
      aria-hidden={isDuplicate ? true : undefined}
    >
      {items.map((item) => {
        const isAll = activeCategory === 'All';
        const isMatch = item.category === activeCategory;
        return (
          <MarqueeCard
            key={`${isDuplicate ? 'dup' : 'src'}-${item.id}`}
            item={item}
            highlighted={!isAll && isMatch}
            dimmed={!isAll && !isMatch}
          />
        );
      })}
    </div>
  );

  return (
    <div
      className="technology-marquee-viewport"
      role="region"
      aria-label={label}
    >
      <div
        className="technology-marquee-track"
        style={{ '--marquee-duration': `${durationSec}s` } as React.CSSProperties}
      >
        {renderGroup(false)}
        {renderGroup(true)}
      </div>
    </div>
  );
};

export const TechnologyEcosystemMarquee: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<EcosystemCategory>('All');

  return (
    <section
      id="ecosystem"
      aria-labelledby="ecosystem-heading"
      className="relative pt-6 pb-16 sm:pb-20 bg-[#070C1D] border-b border-white/[0.08] overflow-x-clip"
    >
      {/* Editorial micro-header sitting seamlessly below Hero CTA */}
      <div className="container-arch relative">
        <div className="max-w-2xl mx-auto text-center space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Our Technology Ecosystem
          </p>
          <h2
            id="ecosystem-heading"
            className="font-display font-semibold text-xl sm:text-2xl text-white tracking-[-0.02em]"
          >
            Built with the technologies shaping the future.
          </h2>
        </div>

        {/* Non-blocking category highlighter */}
        <div
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
          role="group"
          aria-label="Highlight technology category in marquee"
        >
          {ECOSYSTEM_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={isActive}
                className={`px-3 py-1 rounded-full font-mono text-[11px] border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1D68CC] border-[#2F80ED] text-white'
                    : 'bg-[#0A1128]/80 border-white/12 text-slate-300 hover:text-white hover:border-white/30'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Full-bleed dual LEFT-TO-RIGHT marquee lanes with soft edge fade masks */}
      <div className="relative mt-8 sm:mt-10 space-y-3 sm:space-y-3.5">
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-28 lg:w-44 bg-gradient-to-r from-[#070C1D] via-[#070C1D]/85 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-28 lg:w-44 bg-gradient-to-l from-[#070C1D] via-[#070C1D]/85 to-transparent"
          aria-hidden="true"
        />

        <MarqueeLane
          items={ECOSYSTEM_ROW_1}
          activeCategory={activeCategory}
          durationSec={52}
          label="Artificial Intelligence and Cloud Infrastructure technologies marquee"
        />
        <MarqueeLane
          items={ECOSYSTEM_ROW_2}
          activeCategory={activeCategory}
          durationSec={60}
          label="Development, Programming, Automation, and DevOps technologies marquee"
        />
      </div>

      <div className="container-arch relative mt-7 text-center">
        <p className="font-mono text-[10px] sm:text-[11px] text-slate-400 leading-relaxed max-w-2xl mx-auto">
          Technologies we work with across engineering engagements—displayed names and
          marks indicate ecosystem familiarity, not official partnerships or endorsements.
        </p>
      </div>
    </section>
  );
};
