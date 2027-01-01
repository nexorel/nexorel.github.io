import React from 'react';

interface BrandLogoProps {
  compact?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ compact = false, className = '' }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" rx="14" fill="#0A1128" />
        <rect
          x="1"
          y="1"
          width="62"
          height="62"
          rx="13"
          stroke="#2F80ED"
          strokeOpacity="0.5"
          strokeWidth="2"
        />
        <path
          d="M32 13L50 23.2V31.8L32 42L14 31.8V23.2L32 13Z"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M14 23.2L32 33.4L50 23.2"
          stroke="#FFFFFF"
          strokeOpacity="0.58"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M14 39.2L32 49.4L50 39.2"
          stroke="#2F80ED"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points="32,19 37.5,22.2 32,25.4 26.5,22.2" fill="#2F80ED" />
        <circle cx="32" cy="33.4" r="3" fill="#FFFFFF" />
      </svg>
      {!compact && (
        <span className="font-display text-[1.05rem] leading-none tracking-[-0.03em] text-white">
          <strong className="font-bold">AI</strong>{' '}
          <span className="font-medium text-slate-200">Solutions</span>
        </span>
      )}
    </span>
  );
};
