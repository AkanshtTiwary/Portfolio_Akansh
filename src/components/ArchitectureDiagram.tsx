import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import type { DiagramEdge, DiagramNode } from '../data/portfolio';

const LAYER_STYLES: Record<DiagramNode['layer'], { badge: string; border: string }> = {
  client: { badge: 'text-[#F1EFE7] bg-[#262626]', border: 'border-[#333333]' },
  gateway: { badge: 'text-[#0C0C0C] bg-[#C5F946]', border: 'border-[#C5F946]/50' },
  service: { badge: 'text-[#C5F946] bg-[#C5F946]/10', border: 'border-[#2E2E2E]' },
  queue: { badge: 'text-[#FBBF24] bg-[#FBBF24]/10', border: 'border-[#FBBF24]/40' },
  data: { badge: 'text-[#60A5FA] bg-[#60A5FA]/10', border: 'border-[#60A5FA]/40' },
  ai: { badge: 'text-[#C084FC] bg-[#C084FC]/10', border: 'border-[#C084FC]/40' },
};

interface ArchitectureDiagramProps {
  title: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  autoPulse?: boolean;
}

export function ArchitectureDiagram({
  title,
  nodes,
  edges,
  autoPulse = false,
}: ArchitectureDiagramProps) {
  const [pulseIndex, setPulseIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoPulse || paused || nodes.length === 0) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % nodes.length);
    }, 1350);

    return () => clearInterval(timer);
  }, [autoPulse, paused, nodes.length]);

  const activeIndex = autoPulse ? pulseIndex % Math.max(nodes.length, 1) : -1;

  return (
    <div
      className="border border-[#282828] bg-[#121212] p-4 sm:p-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#242424] pb-3">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#8E8E8E]">{title}</span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[#C5F946]">
          <span className="relative flex h-2 w-2">
            {autoPulse && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C5F946] opacity-75" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C5F946]" />
          </span>
          {autoPulse ? 'Live Flow' : 'Architecture'}
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, index) => {
          const style = LAYER_STYLES[node.layer];
          const isActive = activeIndex === index;
          const outgoing = edges.filter((e) => e.from === node.id);

          return (
            <motion.div
              key={node.id}
              onClick={() => autoPulse && setPulseIndex(index)}
              whileHover={{ y: -2 }}
              transition={{ duration: 0.2 }}
              className={`relative flex flex-col justify-between border p-3.5 transition-colors ${
                style.border
              } ${isActive ? 'bg-[#191E12]' : 'bg-[#171717]'} ${
                autoPulse ? 'cursor-pointer' : ''
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId={`pulse-ring-${title}`}
                  aria-hidden="true"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="pointer-events-none absolute inset-0 border border-[#C5F946]"
                />
              )}

              <div className="relative">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className={`px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${style.badge}`}>
                    {node.layer}
                  </span>
                  <span className={`font-mono text-[10px] ${isActive ? 'text-[#C5F946]' : 'text-[#666666]'}`}>
                    0{index + 1}
                  </span>
                </div>
                <p className="font-display text-sm font-semibold text-[#F1EFE7]">{node.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#9A9A9A]">{node.sublabel}</p>
              </div>

              {outgoing.length > 0 && (
                <div className="relative mt-3 flex flex-wrap gap-1.5 border-t border-[#242424] pt-2.5">
                  {outgoing.map((edge) => {
                    const target = nodes.find((n) => n.id === edge.to);
                    return (
                      <span
                        key={`${edge.from}-${edge.to}`}
                        className="inline-flex items-center gap-1 font-mono text-[10px] text-[#8E8E8E]"
                      >
                        <ArrowRight className="h-2.5 w-2.5 text-[#C5F946]" aria-hidden="true" />
                        <span>
                          {edge.label} → {target?.label}
                        </span>
                      </span>
                    );
                  })}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
