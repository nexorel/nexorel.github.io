import React from 'react';
import { TechIconKey } from '../../data/technologies';

interface TechIconProps {
  id: TechIconKey;
  className?: string;
}

/**
 * Clean monochrome/duotone geometric SVG marks representing each technology category
 * without relying on fragile external CDN icon URLs or implying commercial partnerships.
 */
export const TechIcon: React.FC<TechIconProps> = ({ id, className = 'w-5 h-5' }) => {
  const base = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'nvidia':
      return (
        <svg {...base}>
          <path d="M3 12c2.5-4.5 6.5-6.5 11.5-5.5 3 .6 5.2 2.4 6.5 5.5-1.3 3.1-3.5 4.9-6.5 5.5-5 1-9-1-11.5-5.5Z" />
          <path d="M8.5 12c1.2-2 3.2-3 5.5-2.6 1.5.3 2.5 1.1 3.1 2.6-.6 1.5-1.6 2.3-3.1 2.6-2.3.4-4.3-.6-5.5-2.6Z" stroke="#2F80ED" />
          <circle cx="13.5" cy="12" r="1.2" fill="#2F80ED" stroke="none" />
        </svg>
      );
    case 'huggingface':
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="9.2" cy="10" r="1" fill="currentColor" stroke="none" />
          <circle cx="14.8" cy="10" r="1" fill="currentColor" stroke="none" />
          <path d="M8.8 14c1 1.4 2.1 2 3.2 2s2.2-.6 3.2-2" stroke="#2F80ED" />
        </svg>
      );
    case 'openai':
      return (
        <svg {...base}>
          <path d="M12 3.5l4.2 2.4v4.8L12 13.1 7.8 10.7V5.9L12 3.5Z" />
          <path d="M12 10.9l4.2 2.4v4.8L12 20.5l-4.2-2.4v-4.8L12 10.9Z" stroke="#2F80ED" />
          <path d="M3.8 8.3L8 10.7M16 10.7l4.2-2.4M3.8 15.7L8 13.3M16 13.3l4.2 2.4" />
        </svg>
      );
    case 'anthropic':
      return (
        <svg {...base}>
          <path d="M4.5 19L10 5h2.2l5.5 14" />
          <path d="M6.8 14.2h8.6" stroke="#2F80ED" />
          <path d="M15.2 5L20 19" strokeOpacity="0.65" />
        </svg>
      );
    case 'ollama':
      return (
        <svg {...base}>
          <path d="M8 19v-7a4 4 0 0 1 8 0v7" />
          <path d="M9 8V5.5M15 8V5.5" stroke="#2F80ED" />
          <circle cx="10.2" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <circle cx="13.8" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
          <path d="M6.5 19h11" />
        </svg>
      );
    case 'amd':
      return (
        <svg {...base}>
          <path d="M5 5h14v14h-4.5v-9.5H5V5Z" />
          <path d="M5 14.5l4.5-4.5V19H5v-4.5Z" stroke="#2F80ED" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...base}>
          <rect x="4" y="10" width="3" height="3" />
          <rect x="8" y="10" width="3" height="3" />
          <rect x="12" y="10" width="3" height="3" stroke="#2F80ED" />
          <rect x="8" y="6.5" width="3" height="3" stroke="#2F80ED" />
          <path d="M2.5 13.5h16.2c1.1 0 2-.5 2.6-1.5-1.2-.8-2.2-.8-3.3-.4-.4 4.2-3 6.9-7.8 6.9-4.2 0-6.8-2-7.7-5Z" />
        </svg>
      );
    case 'kubernetes':
      return (
        <svg {...base}>
          <polygon points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5" />
          <circle cx="12" cy="12" r="3.2" stroke="#2F80ED" />
          <path d="M12 3v5.8M12 15.2V21M4.2 7.5l5 2.9M14.8 13.6l5 2.9M19.8 7.5l-5 2.9M9.2 13.6l-5 2.9" strokeOpacity="0.6" />
        </svg>
      );
    case 'linux':
      return (
        <svg {...base}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M7.5 10l3 2.5-3 2.5" stroke="#2F80ED" />
          <path d="M12.5 15h4" />
        </svg>
      );
    case 'terraform':
      return (
        <svg {...base}>
          <polygon points="4,4 9.5,7.2 9.5,13.6 4,10.4" />
          <polygon points="10.8,7.8 16.3,11 16.3,17.4 10.8,14.2" stroke="#2F80ED" />
          <polygon points="10.8,14.9 16.3,18.1 16.3,21 10.8,17.8" strokeOpacity="0.6" />
          <polygon points="17.5,7.8 20.5,6.1 20.5,12.5 17.5,14.2" />
        </svg>
      );
    case 'n8n':
      return (
        <svg {...base}>
          <circle cx="5.5" cy="12" r="2.2" />
          <circle cx="12" cy="7" r="2.2" stroke="#2F80ED" />
          <circle cx="12" cy="17" r="2.2" />
          <circle cx="18.5" cy="12" r="2.2" stroke="#2F80ED" />
          <path d="M7.4 10.6l2.8-2.2M7.4 13.4l2.8 2.2M13.8 8.4l2.8 2.2M13.8 15.6l2.8-2.2" />
        </svg>
      );
    case 'apis':
      return (
        <svg {...base}>
          <path d="M7 7L3 12l4 5" />
          <path d="M17 7l4 5-4 5" />
          <path d="M13.5 6l-3 12" stroke="#2F80ED" />
        </svg>
      );
    case 'github-actions':
      return (
        <svg {...base}>
          <circle cx="6.5" cy="6.5" r="2.2" />
          <circle cx="17.5" cy="6.5" r="2.2" stroke="#2F80ED" />
          <circle cx="17.5" cy="17.5" r="2.2" />
          <path d="M6.5 8.7v6.3a2.5 2.5 0 0 0 2.5 2.5h6.3M8.7 6.5h6.6M17.5 8.7v6.6" />
        </svg>
      );
    case 'aws':
      return (
        <svg {...base}>
          <path d="M6.5 13.5a3.5 3.5 0 0 1-.4-6.98 5 5 0 0 1 9.6-1.4A4 4 0 0 1 18 13.5H6.5Z" />
          <path d="M4.5 17.5c3.5 2.4 11.5 2.4 15 0" stroke="#2F80ED" />
          <path d="M17.5 16.5l2 1-.6 2" stroke="#2F80ED" />
        </svg>
      );
    case 'cloudflare':
      return (
        <svg {...base}>
          <path d="M5 16.5h12.5a3.2 3.2 0 0 0 .3-6.38 4.8 4.8 0 0 0-9.1-1.35A3.6 3.6 0 0 0 5 16.5Z" />
          <path d="M14 16.5h5.5M15.8 13.5h4.2" stroke="#2F80ED" />
        </svg>
      );
    case 'prometheus':
      return (
        <svg {...base}>
          <path d="M12 3.5c-2.2 3-4.2 5.2-4.2 8.2a4.2 4.2 0 0 0 8.4 0c0-3-2-5.2-4.2-8.2Z" stroke="#2F80ED" />
          <path d="M6 19.5h12M8.5 16.5h7" />
        </svg>
      );
    case 'grafana':
      return (
        <svg {...base}>
          <path d="M4 17l4.5-5.5 3.5 3L16 8l4 3.5" stroke="#2F80ED" />
          <rect x="3" y="4" width="18" height="16" rx="2" strokeOpacity="0.65" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg {...base}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" />
          <path d="M5 6.5v5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5" />
          <path d="M5 11.5v5.5c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8v-5.5" stroke="#2F80ED" />
        </svg>
      );
    case 'redis':
      return (
        <svg {...base}>
          <polygon points="12,4 20,8 12,12 4,8" />
          <path d="M4 12.2l8 4 8-4" stroke="#2F80ED" />
          <path d="M4 16.2l8 4 8-4" strokeOpacity="0.65" />
        </svg>
      );
    case 'vectordb':
      return (
        <svg {...base}>
          <circle cx="6.5" cy="7" r="1.8" />
          <circle cx="17.5" cy="6.5" r="1.8" stroke="#2F80ED" />
          <circle cx="12" cy="12" r="2.2" fill="#2F80ED" stroke="none" />
          <circle cx="6" cy="17.5" r="1.8" />
          <circle cx="18" cy="17" r="1.8" />
          <path d="M8 8l2.5 2.5M16 8l-2.5 2.5M7.5 16l3-2.5M16.5 15.8l-3-2.3" strokeOpacity="0.7" />
        </svg>
      );
  }
};
