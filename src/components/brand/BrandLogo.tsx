import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  size?: 'sm' | 'md';
  showTagline?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  compact = false,
  size = 'sm',
  showTagline = false,
  className = '',
}) => {
  const isMd = size === 'md';
  const dim = isMd ? 48 : 40;

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src="/brand/ai-solutions-mark.webp"
        alt={compact ? 'AI Solutions' : ''}
        width={dim}
        height={dim}
        decoding="async"
        className={`shrink-0 rounded-lg object-cover border border-[#2F80ED]/35 bg-[#060B1A] ${
          isMd ? 'w-12 h-12' : 'w-10 h-10'
        }`}
      />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display tracking-[-0.03em] text-white ${
              isMd ? 'text-[1.2rem]' : 'text-[1.08rem]'
            }`}
          >
            <strong className="font-bold">AI</strong>{' '}
            <span className="font-medium text-slate-200">Solutions</span>
          </span>
          {showTagline && (
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 mt-1.5">
              Innovate · Automate · Scale
            </span>
          )}
        </span>
      )}
    </span>
  );
};
