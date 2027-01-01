import React from 'react';
import { SchematicId } from '../../data/capabilities';

interface CapabilitySchematicProps {
  id: SchematicId;
}

/**
 * Eight distinct architectural SVG schematics—one bespoke engineering diagram
 * per core capability to avoid generic repetitive card visuals.
 */
export const CapabilitySchematic: React.FC<CapabilitySchematicProps> = ({ id }) => {
  const frameProps = {
    viewBox: '0 0 360 176',
    fill: 'none',
    className: 'w-full h-auto',
    'aria-hidden': true as const,
  };

  switch (id) {
    case 'ai-engineering':
      return (
        <svg {...frameProps}>
          <rect x="16" y="60" width="76" height="56" rx="6" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="54" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">INPUT</text>
          <text x="54" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Space Grotesk">Typed API</text>

          <rect x="134" y="34" width="92" height="108" rx="6" fill="#152147" stroke="#2F80ED" strokeWidth="1.5" />
          <text x="180" y="58" textAnchor="middle" fill="#7AB3FF" fontSize="9" fontFamily="JetBrains Mono">EVAL CORE</text>
          <rect x="148" y="70" width="64" height="22" rx="4" fill="#0A1128" stroke="rgba(255,255,255,0.18)" />
          <text x="180" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="Inter">Model Call</text>
          <rect x="148" y="102" width="64" height="22" rx="4" fill="#0A1128" stroke="#2F80ED" strokeOpacity="0.6" />
          <text x="180" y="116" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter">Schema Gate</text>

          <rect x="268" y="60" width="76" height="56" rx="6" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="306" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="9" fontFamily="JetBrains Mono">OUTPUT</text>
          <text x="306" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Space Grotesk">Verified JSON</text>

          <path d="M92 88H134" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <path d="M226 88H268" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <path d="M180 142V162H54V116" stroke="rgba(255,255,255,0.22)" strokeDasharray="3 4" />
          <rect x="74" y="152" width="88" height="18" rx="3" fill="#060B1A" />
          <text x="118" y="164" textAnchor="middle" fill="#8B9BB4" fontSize="8" fontFamily="JetBrains Mono">RETRY / FALLBACK</text>
        </svg>
      );

    case 'ai-agents':
      return (
        <svg {...frameProps}>
          <circle cx="180" cy="88" r="56" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 5" />
          <rect x="136" y="62" width="88" height="52" rx="8" fill="#152147" stroke="#2F80ED" strokeWidth="1.5" />
          <text x="180" y="84" textAnchor="middle" fill="#7AB3FF" fontSize="9" fontFamily="JetBrains Mono">PLANNER</text>
          <text x="180" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Space Grotesk">AI Agent</text>

          <rect x="20" y="24" width="78" height="36" rx="5" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="59" y="45" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Inter">RAG Lookup</text>

          <rect x="262" y="24" width="78" height="36" rx="5" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="301" y="45" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Inter">REST Tools</text>

          <rect x="20" y="116" width="78" height="36" rx="5" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="59" y="137" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Inter">SQL / State</text>

          <rect x="262" y="116" width="78" height="36" rx="5" fill="#0A1128" stroke="#2F80ED" strokeOpacity="0.65" />
          <text x="301" y="137" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Inter">Human Gate</text>

          <path d="M98 42L136 74" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
          <path d="M224 74L262 42" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
          <path d="M98 134L136 102" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" />
          <path d="M224 102L262 134" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
        </svg>
      );

    case 'business-automation':
      return (
        <svg {...frameProps}>
          {['Trigger', 'n8n Flow', 'Transform', 'Sync'].map((label, i) => {
            const x = 18 + i * 86;
            const active = i === 1 || i === 3;
            return (
              <g key={label}>
                <rect
                  x={x}
                  y={i % 2 === 0 ? 48 : 84}
                  width="68"
                  height="44"
                  rx="6"
                  fill={active ? '#152147' : '#0A1128'}
                  stroke={active ? '#2F80ED' : 'rgba(255,255,255,0.22)'}
                  strokeWidth={active ? 1.5 : 1}
                />
                <text
                  x={x + 34}
                  y={(i % 2 === 0 ? 48 : 84) + 26}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10"
                  fontWeight="500"
                  fontFamily="Inter"
                >
                  {label}
                </text>
              </g>
            );
          })}
          <path d="M86 70H95V106H104" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <path d="M172 106H181V70H190" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <path d="M258 70H267V106H276" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <text x="180" y="158" textAnchor="middle" fill="#8B9BB4" fontSize="9" fontFamily="JetBrains Mono">
            IDEMPOTENT WEBHOOKS · RETRIES · ALERTS
          </text>
        </svg>
      );

    case 'llm-integration':
      return (
        <svg {...frameProps}>
          <rect x="20" y="34" width="84" height="108" rx="6" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="62" y="56" textAnchor="middle" fill="#8B9BB4" fontSize="8.5" fontFamily="JetBrains Mono">CORPUS</text>
          <rect x="32" y="68" width="60" height="10" rx="2" fill="rgba(255,255,255,0.16)" />
          <rect x="32" y="85" width="60" height="10" rx="2" fill="#2F80ED" fillOpacity="0.6" />
          <rect x="32" y="102" width="44" height="10" rx="2" fill="rgba(255,255,255,0.12)" />
          <rect x="32" y="119" width="54" height="10" rx="2" fill="rgba(255,255,255,0.12)" />

          <rect x="136" y="56" width="88" height="64" rx="6" fill="#152147" stroke="#2F80ED" strokeWidth="1.5" />
          <text x="180" y="82" textAnchor="middle" fill="#7AB3FF" fontSize="9" fontFamily="JetBrains Mono">VECTOR INDEX</text>
          <text x="180" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Space Grotesk">Top-K RAG</text>

          <rect x="256" y="30" width="84" height="48" rx="6" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
          <text x="298" y="58" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="Inter">Cloud LLMs</text>
          <rect x="256" y="98" width="84" height="48" rx="6" fill="#0A1128" stroke="#2F80ED" strokeOpacity="0.6" />
          <text x="298" y="126" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Inter">Ollama Local</text>

          <path d="M104 88H136" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <path d="M224 76L256 54" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
          <path d="M224 100L256 122" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
        </svg>
      );

    case 'software-engineering':
      return (
        <svg {...frameProps}>
          {[
            { y: 24, label: 'FRONTEND · REACT / TS', active: false },
            { y: 66, label: 'DOMAIN SERVICES · API LAYER', active: true },
            { y: 108, label: 'DATA · POSTGRESQL / REDIS', active: false },
          ].map((row) => (
            <g key={row.label}>
              <rect
                x="44"
                y={row.y}
                width="272"
                height="32"
                rx="5"
                fill={row.active ? '#152147' : '#0A1128'}
                stroke={row.active ? '#2F80ED' : 'rgba(255,255,255,0.2)'}
                strokeWidth={row.active ? 1.5 : 1}
              />
              <text
                x="180"
                y={row.y + 20}
                textAnchor="middle"
                fill={row.active ? '#FFFFFF' : '#CBD5E1'}
                fontSize="10"
                fontFamily="JetBrains Mono"
                letterSpacing="0.06em"
              >
                {row.label}
              </text>
            </g>
          ))}
          <path d="M180 56V66M180 98V108" stroke="#2F80ED" strokeWidth="1.5" />
          <text x="180" y="160" textAnchor="middle" fill="#8B9BB4" fontSize="9" fontFamily="JetBrains Mono">
            CLEAN ARCHITECTURE · STRICT TYPES · TESTS
          </text>
        </svg>
      );

    case 'cloud-devops':
      return (
        <svg {...frameProps}>
          <rect x="20" y="26" width="320" height="124" rx="8" fill="#060B1A" stroke="rgba(255,255,255,0.16)" strokeDasharray="5 4" />
          <text x="34" y="44" fill="#8B9BB4" fontSize="8.5" fontFamily="JetBrains Mono">CLOUD VPC · TERRAFORM IaC</text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x={38 + i * 98}
                y={60}
                width="86"
                height="70"
                rx="6"
                fill={i === 1 ? '#152147' : '#0A1128'}
                stroke={i === 1 ? '#2F80ED' : 'rgba(255,255,255,0.22)'}
              />
              <text x={81 + i * 98} y={84} textAnchor="middle" fill="#7AB3FF" fontSize="8.5" fontFamily="JetBrains Mono">
                POD 0{i + 1}
              </text>
              <rect x={52 + i * 98} y={96} width="58" height="18" rx="3" fill="#060B1A" stroke="rgba(255,255,255,0.14)" />
              <text x={81 + i * 98} y={108} textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="Inter">
                Docker
              </text>
            </g>
          ))}
          <path d="M124 95H136M222 95H234" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
        </svg>
      );

    case 'ai-infrastructure':
      return (
        <svg {...frameProps}>
          <rect x="26" y="30" width="90" height="116" rx="6" fill="#0A1128" stroke="rgba(255,255,255,0.2)" />
          <text x="71" y="50" textAnchor="middle" fill="#8B9BB4" fontSize="8.5" fontFamily="JetBrains Mono">INFERENCE</text>
          {[0, 1, 2, 3].map((r) => (
            <rect
              key={r}
              x="40"
              y={60 + r * 20}
              width="62"
              height="12"
              rx="2"
              fill={r < 2 ? '#2F80ED' : 'rgba(255,255,255,0.12)'}
              fillOpacity={r === 0 ? 0.9 : r === 1 ? 0.55 : 1}
            />
          ))}

          <rect x="148" y="48" width="92" height="80" rx="6" fill="#152147" stroke="#2F80ED" strokeWidth="1.5" />
          <text x="194" y="80" textAnchor="middle" fill="#7AB3FF" fontSize="9" fontFamily="JetBrains Mono">SERVING</text>
          <text x="194" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="600" fontFamily="Space Grotesk">Queue + Cache</text>

          <rect x="268" y="48" width="66" height="80" rx="6" fill="#0A1128" stroke="rgba(255,255,255,0.2)" />
          <text x="301" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="JetBrains Mono">METRICS</text>
          <path d="M280 108L292 98L304 104L322 92" stroke="#2F80ED" strokeWidth="1.8" strokeLinecap="round" />

          <path d="M116 88H148" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
          <path d="M240 88H268" stroke="#2F80ED" strokeWidth="1.5" className="animate-signal-dash" />
        </svg>
      );

    case 'api-integration':
      return (
        <svg {...frameProps}>
          <rect x="136" y="64" width="88" height="48" rx="6" fill="#152147" stroke="#2F80ED" strokeWidth="1.5" />
          <text x="180" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="600" fontFamily="Space Grotesk">API Gateway</text>
          {[
            { x: 18, y: 26, label: 'CRM' },
            { x: 18, y: 114, label: 'ERP' },
            { x: 274, y: 26, label: 'Auth / RBAC' },
            { x: 274, y: 114, label: 'Database' },
          ].map((b) => (
            <g key={b.label}>
              <rect x={b.x} y={b.y} width="68" height="36" rx="5" fill="#0A1128" stroke="rgba(255,255,255,0.22)" />
              <text x={b.x + 34} y={b.y + 22} textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="Inter">
                {b.label}
              </text>
            </g>
          ))}
          <path d="M86 44L136 78" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
          <path d="M86 132L136 98" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
          <path d="M224 78L274 44" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
          <path d="M224 98L274 132" stroke="#2F80ED" strokeWidth="1.4" className="animate-signal-dash" />
        </svg>
      );
  }
};
