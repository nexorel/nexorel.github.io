import React, { useEffect, useRef, useState } from 'react';

interface ArchNode {
  id: string;
  label: string;
  layer: string;
  x: number; // percentage 0..100
  y: number; // percentage 0..100
  detail: string;
  protocol: string;
}

const ARCH_NODES: ArchNode[] = [
  {
    id: 'client',
    label: 'Client Apps',
    layer: 'EDGE',
    x: 18,
    y: 26,
    detail: 'Web apps, internal dashboards, and webhook intake portals consuming typed HTTPS APIs.',
    protocol: 'TLS 1.3 · REST',
  },
  {
    id: 'agent',
    label: 'AI Agent Core',
    layer: 'ORCHESTRATION',
    x: 52,
    y: 22,
    detail: 'Tool-calling orchestration planning steps, enforcing schemas, and routing human review.',
    protocol: 'JSON Schema · Queues',
  },
  {
    id: 'llm',
    label: 'LLM & RAG Engine',
    layer: 'INTELLIGENCE',
    x: 82,
    y: 44,
    detail: 'OpenAI, Anthropic, or local Ollama models grounded by vector similarity retrieval.',
    protocol: 'Streaming · Vectors',
  },
  {
    id: 'automation',
    label: 'n8n & API Bus',
    layer: 'INTEGRATION',
    x: 24,
    y: 70,
    detail: 'Multi-system workflows syncing CRMs, ERPs, documents, alerts, and database writes.',
    protocol: 'Webhooks · OAuth 2.0',
  },
  {
    id: 'infra',
    label: 'Cloud / K8s Runtime',
    layer: 'INFRASTRUCTURE',
    x: 62,
    y: 78,
    detail: 'Docker containers, Kubernetes scheduling, hardened Linux nodes, and Prometheus telemetry.',
    protocol: 'IaC · OpenTelemetry',
  },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [1, 2],
  [0, 3],
  [1, 3],
  [1, 4],
  [2, 4],
  [3, 4],
];

/**
 * Interactive multi-layer computational architecture visualization.
 * Renders a subtle, high-DPI HTML5 Canvas signal grid & packet flow behind
 * accessible interactive DOM nodes (no heavy WebGL/Three.js bundle overhead).
 */
export const SystemArchitectureCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>('agent');
  const selectedRef = useRef<string>('agent');

  useEffect(() => {
    selectedRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = 0;

    const packets = EDGES.map((edge, idx) => ({
      edgeIdx: idx,
      from: edge[0],
      to: edge[1],
      t: (idx * 0.17) % 1,
      speed: 0.0024 + (idx % 3) * 0.0007,
    }));

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Background blueprint dots
      ctx.fillStyle = 'rgba(47, 128, 237, 0.16)';
      const step = 32;
      for (let x = step / 2; x < width; x += step) {
        for (let y = step / 2; y < height; y += step) {
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }

      // Compute node pixel positions
      const pts = ARCH_NODES.map((n) => ({
        x: (n.x / 100) * width,
        y: (n.y / 100) * height,
        id: n.id,
      }));

      // Edges
      const activeIdx = ARCH_NODES.findIndex((n) => n.id === selectedRef.current);
      EDGES.forEach(([a, b]) => {
        const isActive = a === activeIdx || b === activeIdx;
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.strokeStyle = isActive
          ? 'rgba(47, 128, 237, 0.72)'
          : 'rgba(255, 255, 255, 0.14)';
        ctx.lineWidth = isActive ? 1.5 : 1;
        ctx.stroke();
      });

      // Subtle architectural rings around selected node
      const activePt = pts[activeIdx];
      if (activePt) {
        ctx.beginPath();
        ctx.arc(activePt.x, activePt.y, 44, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(47, 128, 237, 0.28)';
        ctx.lineWidth = 1;
        ctx.setLineDash([4, 6]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Traveling signal packets
      packets.forEach((p) => {
        if (!reducedMotion) {
          p.t = (p.t + p.speed) % 1;
        }
        const a = pts[p.from];
        const b = pts[p.to];
        const px = a.x + (b.x - a.x) * p.t;
        const py = a.y + (b.y - a.y) * p.t;
        const highlight = p.from === activeIdx || p.to === activeIdx;

        ctx.beginPath();
        ctx.arc(px, py, highlight ? 3.2 : 2.2, 0, Math.PI * 2);
        ctx.fillStyle = highlight ? '#FFFFFF' : '#2F80ED';
        ctx.fill();

        if (highlight) {
          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(47, 128, 237, 0.5)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    resize();
    drawFrame();

    const ro = new ResizeObserver(() => {
      resize();
      if (reducedMotion) drawFrame();
    });
    ro.observe(container);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const activeNode = ARCH_NODES.find((n) => n.id === selectedId) ?? ARCH_NODES[1];

  return (
    <div className="rounded-xl border border-white/12 bg-[#060B1A] overflow-hidden">
      {/* Top chrome bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 bg-[#0A1128]/90">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#2F80ED] shrink-0" aria-hidden="true" />
          <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] text-slate-300 truncate">
            System Topology · Live Map
          </span>
        </div>
        <span className="hidden sm:inline font-mono text-[11px] text-slate-400 shrink-0">
          Select node to inspect
        </span>
      </div>

      {/* Canvas & interactive node layer */}
      <div
        ref={containerRef}
        className="relative h-[300px] sm:h-[340px] lg:h-[370px] w-full select-none"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        />

        {ARCH_NODES.map((node) => {
          const isSelected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              aria-pressed={isSelected}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 text-left rounded-lg border px-2.5 py-1.5 sm:px-3 sm:py-2 transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-[#152147] border-[#2F80ED] text-white z-20'
                  : 'bg-[#0A1128]/95 border-white/15 text-slate-200 hover:border-white/35 z-10'
              }`}
            >
              <span className="block font-mono text-[9px] sm:text-[10px] tracking-[0.12em] text-[#2F80ED] uppercase leading-none mb-1">
                {node.layer}
              </span>
              <span className="block text-[11px] sm:text-xs font-semibold whitespace-nowrap leading-none">
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Inspector readout */}
      <div className="border-t border-white/10 bg-[#0F1836]/80 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2 py-0.5 rounded bg-[#2F80ED]/15 text-[#7AB3FF] border border-[#2F80ED]/35">
              {activeNode.layer}
            </span>
            <span className="text-sm font-semibold text-white">{activeNode.label}</span>
          </div>
          <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed">
            {activeNode.detail}
          </p>
        </div>
        <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap shrink-0">
          {activeNode.protocol}
        </span>
      </div>
    </div>
  );
};
