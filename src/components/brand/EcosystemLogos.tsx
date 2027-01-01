import React from 'react';
import { EcosystemLogoId } from '../../data/ecosystemMarquee';

interface EcosystemLogoProps {
  id: EcosystemLogoId;
  className?: string;
}

/**
 * Self-contained, zero-dependency 24x24 geometric brand marks tailored for
 * dark navy surfaces (#0A1128 / #060B1A) with restrained #2F80ED accents.
 * These are purely illustrative ecosystem identifiers and imply no commercial partnership.
 */
export const EcosystemLogo: React.FC<EcosystemLogoProps> = React.memo(
  ({ id, className = 'w-5 h-5' }) => {
    const base = {
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.7,
      strokeLinecap: 'round' as const,
      strokeLinejoin: 'round' as const,
      className,
      'aria-hidden': true as const,
    };

    switch (id) {
      case 'openai':
        return (
          <svg {...base}>
            <path d="M12 3.2l4.3 2.5v5L12 13.2 7.7 10.7v-5L12 3.2Z" />
            <path d="M12 10.8l4.3 2.5v5L12 20.8l-4.3-2.5v-5l4.3-2.5Z" stroke="#2F80ED" />
            <path d="M3.7 8.2L8 10.7M16 10.7l4.3-2.5M3.7 15.8L8 13.3M16 13.3l4.3 2.5" />
          </svg>
        );
      case 'google-gemini':
        return (
          <svg {...base}>
            <path
              d="M12 2.8c.9 4.8 4.4 8.3 9.2 9.2-4.8.9-8.3 4.4-9.2 9.2-.9-4.8-4.4-8.3-9.2-9.2 4.8-.9 8.3-4.4 9.2-9.2Z"
              fill="#2F80ED"
              fillOpacity="0.22"
              stroke="#2F80ED"
            />
            <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
          </svg>
        );
      case 'anthropic':
        return (
          <svg {...base}>
            <path d="M4.2 19L9.8 5h2.4l5.6 14" />
            <path d="M6.7 14.2h8.6" stroke="#2F80ED" />
            <path d="M15 5l4.8 14" strokeOpacity="0.65" />
          </svg>
        );
      case 'nvidia':
      case 'nvidia-cuda':
        return (
          <svg {...base}>
            <path d="M2.8 12c2.5-4.4 6.6-6.4 11.6-5.4 3 .6 5.2 2.4 6.8 5.4-1.6 3-3.8 4.8-6.8 5.4-5 1-9.1-1-11.6-5.4Z" />
            <path
              d="M8.2 12c1.2-2 3.3-3 5.6-2.5 1.5.3 2.6 1.1 3.2 2.5-.6 1.4-1.7 2.2-3.2 2.5-2.3.5-4.4-.5-5.6-2.5Z"
              stroke="#2F80ED"
            />
            <circle cx="13.5" cy="12" r="1.3" fill="#2F80ED" stroke="none" />
          </svg>
        );
      case 'huggingface':
        return (
          <svg {...base}>
            <circle cx="12" cy="12" r="8.5" />
            <circle cx="9.2" cy="10" r="1" fill="currentColor" stroke="none" />
            <circle cx="14.8" cy="10" r="1" fill="currentColor" stroke="none" />
            <path d="M8.6 14c1.1 1.4 2.2 2 3.4 2s2.3-.6 3.4-2" stroke="#2F80ED" />
          </svg>
        );
      case 'ollama':
        return (
          <svg {...base}>
            <path d="M8 19v-7a4 4 0 0 1 8 0v7" />
            <path d="M9 8V5.2M15 8V5.2" stroke="#2F80ED" />
            <circle cx="10.2" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
            <circle cx="13.8" cy="11.5" r="0.9" fill="currentColor" stroke="none" />
            <path d="M6.2 19h11.6" />
          </svg>
        );
      case 'langchain':
        return (
          <svg {...base}>
            <path d="M9.5 14.5l-1.8 1.8a3 3 0 1 1-4.2-4.2l2.6-2.6a3 3 0 0 1 4.2 0" />
            <path
              d="M14.5 9.5l1.8-1.8a3 3 0 1 1 4.2 4.2l-2.6 2.6a3 3 0 0 1-4.2 0"
              stroke="#2F80ED"
            />
            <path d="M9 15l6-6" strokeOpacity="0.65" />
          </svg>
        );
      case 'llamaindex':
        return (
          <svg {...base}>
            <rect x="4" y="4.5" width="4" height="15" rx="1" />
            <rect x="10" y="8" width="4" height="11.5" rx="1" stroke="#2F80ED" />
            <rect x="16" y="11.5" width="4" height="8" rx="1" strokeOpacity="0.7" />
          </svg>
        );
      case 'pytorch':
        return (
          <svg {...base}>
            <path d="M15.8 6.8A6.5 6.5 0 1 1 8.4 7.3L12 3.7" />
            <circle cx="15.8" cy="6.8" r="1.4" fill="#2F80ED" stroke="none" />
          </svg>
        );
      case 'tensorflow':
        return (
          <svg {...base}>
            <path d="M12 3.5l7.5 4.3v3l-4.5-2.6v3.2l2.6 1.5v2.9L15 14.3V20l-3 1.7-3-1.7v-9.6L4.5 13V7.8L12 3.5Z" />
            <path d="M12 3.5V21.7" stroke="#2F80ED" strokeOpacity="0.85" />
          </svg>
        );
      case 'aws':
        return (
          <svg {...base}>
            <path d="M6.4 13.4a3.4 3.4 0 0 1-.4-6.8A5 5 0 0 1 15.6 5.3a4 4 0 0 1 2.4 8.1H6.4Z" />
            <path d="M4.5 17.5c3.5 2.4 11.5 2.4 15 0" stroke="#2F80ED" />
            <path d="M17.5 16.5l2 1-.6 2" stroke="#2F80ED" />
          </svg>
        );
      case 'azure':
        return (
          <svg {...base}>
            <path d="M4.5 18.5L10.2 5h4.2l-3.6 8.8 5.2 2.2-11.5 2.5Z" />
            <path d="M14.4 5L19.5 18.5h-5.8L12 13.2" stroke="#2F80ED" />
          </svg>
        );
      case 'google-cloud':
        return (
          <svg {...base}>
            <path d="M7 16.8h10a4 4 0 0 0 .8-7.9A5.4 5.4 0 0 0 7.4 7.3a3.8 3.8 0 0 0-.4 9.5Z" />
            <circle cx="12" cy="12.5" r="2.2" stroke="#2F80ED" />
          </svg>
        );
      case 'cloudflare':
        return (
          <svg {...base}>
            <path d="M4.8 16.5h12.6a3.2 3.2 0 0 0 .3-6.4 4.8 4.8 0 0 0-9.1-1.3 3.6 3.6 0 0 0-3.8 7.7Z" />
            <path d="M14 16.5h5.5M15.8 13.5h4.2" stroke="#2F80ED" />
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
            <circle cx="12" cy="12" r="3.1" stroke="#2F80ED" />
            <path d="M12 3v5.9M12 15.1V21M4.2 7.5l5.1 2.9M14.7 13.6l5.1 2.9M19.8 7.5l-5.1 2.9M9.3 13.6l-5.1 2.9" strokeOpacity="0.6" />
          </svg>
        );
      case 'linux':
        return (
          <svg {...base}>
            <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
            <path d="M7.5 9.8l3 2.5-3 2.5" stroke="#2F80ED" />
            <path d="M12.5 14.8h4" />
          </svg>
        );
      case 'terraform':
        return (
          <svg {...base}>
            <polygon points="4,4 9.4,7.1 9.4,13.4 4,10.3" />
            <polygon points="10.7,7.7 16.1,10.8 16.1,17.1 10.7,14" stroke="#2F80ED" />
            <polygon points="10.7,14.8 16.1,17.9 16.1,21 10.7,17.9" strokeOpacity="0.6" />
            <polygon points="17.4,7.7 20.4,6 20.4,12.3 17.4,14" />
          </svg>
        );
      case 'ansible':
        return (
          <svg {...base}>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7l4 10-4.8-3.6L8.2 17 12 7Z" stroke="#2F80ED" />
          </svg>
        );
      case 'amd':
        return (
          <svg {...base}>
            <path d="M5 5h14v14h-4.5V9.5H5V5Z" />
            <path d="M5 14.5l4.5-4.5V19H5v-4.5Z" stroke="#2F80ED" />
          </svg>
        );
      case 'python':
        return (
          <svg {...base}>
            <path d="M12 3.8h-2.5a3 3 0 0 0-3 3v2.5h5.5V11H6.5a3 3 0 0 0-3 3v1.5a3 3 0 0 0 3 3h1.8" />
            <path
              d="M12 20.2h2.5a3 3 0 0 0 3-3v-2.5H12V13h5.5a3 3 0 0 0 3-3V8.5a3 3 0 0 0-3-3h-1.8"
              stroke="#2F80ED"
            />
            <circle cx="9.2" cy="6.6" r="0.8" fill="currentColor" stroke="none" />
            <circle cx="14.8" cy="17.4" r="0.8" fill="#2F80ED" stroke="none" />
          </svg>
        );
      case 'javascript':
        return (
          <svg {...base}>
            <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
            <text
              x="12"
              y="15.5"
              textAnchor="middle"
              fill="#FFFFFF"
              stroke="none"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              JS
            </text>
          </svg>
        );
      case 'typescript':
        return (
          <svg {...base}>
            <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" stroke="#2F80ED" />
            <text
              x="12"
              y="15.5"
              textAnchor="middle"
              fill="#FFFFFF"
              stroke="none"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              TS
            </text>
          </svg>
        );
      case 'react':
        return (
          <svg {...base}>
            <circle cx="12" cy="12" r="1.8" fill="#2F80ED" stroke="none" />
            <ellipse cx="12" cy="12" rx="8.8" ry="3.4" />
            <ellipse cx="12" cy="12" rx="8.8" ry="3.4" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="8.8" ry="3.4" transform="rotate(120 12 12)" strokeOpacity="0.65" />
          </svg>
        );
      case 'nextjs':
        return (
          <svg {...base}>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M9 15.5v-7l7.2 8.5" />
            <path d="M15 8.5v4.2" stroke="#2F80ED" />
          </svg>
        );
      case 'nodejs':
        return (
          <svg {...base}>
            <polygon points="12,3.2 19.6,7.6 19.6,16.4 12,20.8 4.4,16.4 4.4,7.6" />
            <path d="M9.5 14.5v-5l5 5v-5" stroke="#2F80ED" />
          </svg>
        );
      case 'go':
        return (
          <svg {...base}>
            <rect x="2.5" y="6" width="19" height="12" rx="3" strokeOpacity="0.55" />
            <text
              x="12"
              y="15"
              textAnchor="middle"
              fill="#FFFFFF"
              stroke="none"
              fontSize="8.8"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              GO
            </text>
          </svg>
        );
      case 'rust':
        return (
          <svg {...base}>
            <circle cx="12" cy="12" r="6.8" />
            <circle cx="12" cy="12" r="2.2" stroke="#2F80ED" />
            <path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M18.5 5.5l-1.7 1.7M7.2 16.8l-1.7 1.7" />
          </svg>
        );
      case 'postgresql':
        return (
          <svg {...base}>
            <ellipse cx="12" cy="6.4" rx="7" ry="2.7" />
            <path d="M5 6.4v5.1c0 1.5 3.13 2.7 7 2.7s7-1.2 7-2.7V6.4" />
            <path d="M5 11.5v5.6c0 1.5 3.13 2.7 7 2.7s7-1.2 7-2.7v-5.6" stroke="#2F80ED" />
          </svg>
        );
      case 'redis':
        return (
          <svg {...base}>
            <polygon points="12,4 20,8 12,12 4,8" />
            <path d="M4 12.2l8 4 8-4" stroke="#2F80ED" />
            <path d="M4 16.2l8 4 8-4" strokeOpacity="0.6" />
          </svg>
        );
      case 'n8n':
        return (
          <svg {...base}>
            <circle cx="5.2" cy="12" r="2.1" />
            <circle cx="12" cy="6.8" r="2.1" stroke="#2F80ED" />
            <circle cx="12" cy="17.2" r="2.1" />
            <circle cx="18.8" cy="12" r="2.1" stroke="#2F80ED" />
            <path d="M7.1 10.6l3-2.3M7.1 13.4l3 2.3M13.9 8.3l3 2.3M13.9 15.7l3-2.3" />
          </svg>
        );
      case 'github-actions':
        return (
          <svg {...base}>
            <circle cx="6.5" cy="6.5" r="2.1" />
            <circle cx="17.5" cy="6.5" r="2.1" stroke="#2F80ED" />
            <circle cx="17.5" cy="17.5" r="2.1" />
            <path d="M6.5 8.6v6.4a2.5 2.5 0 0 0 2.5 2.5h6.4M8.6 6.5h6.8M17.5 8.6v6.8" />
          </svg>
        );
      case 'gitlab':
        return (
          <svg {...base}>
            <path d="M12 20L4 13l2.2-8.2L8.8 11h6.4l2.6-6.2L20 13l-8 7Z" />
            <path d="M4 13h16" stroke="#2F80ED" strokeOpacity="0.75" />
          </svg>
        );
      case 'prometheus':
        return (
          <svg {...base}>
            <path
              d="M12 3.5c-2.2 3-4.2 5.2-4.2 8.2a4.2 4.2 0 0 0 8.4 0c0-3-2-5.2-4.2-8.2Z"
              stroke="#2F80ED"
            />
            <path d="M6 19.5h12M8.5 16.5h7" />
          </svg>
        );
      case 'grafana':
        return (
          <svg {...base}>
            <rect x="3.5" y="4.5" width="17" height="15" rx="2" strokeOpacity="0.65" />
            <path d="M5.5 16l4-5 3.2 2.8L16 8.5l2.5 3" stroke="#2F80ED" />
          </svg>
        );
      case 'hashicorp':
        return (
          <svg {...base}>
            <path d="M9.5 4.5L5.5 7v10l4 2.5v-5.5l5 3v2.5l4-2.5V7l-4-2.5V10l-5-3V4.5Z" />
            <path d="M9.5 11h5v2h-5z" fill="#2F80ED" stroke="none" />
          </svg>
        );
    }
  },
);

EcosystemLogo.displayName = 'EcosystemLogo';
