import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { DiagramEdge, DiagramNode } from '../data/portfolio';

interface ArchitectureDiagramProps {
  title: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

export function ArchitectureDiagram({ title, nodes, edges }: ArchitectureDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>(nodes[0]?.id ?? '');
  const selectedNode = nodes.find((n) => n.id === selectedId);
  const relatedEdges = edges.filter((e) => e.from === selectedId || e.to === selectedId);

  return (
    <div className="border border-white/15 bg-[#0A0A0A] p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <span className="font-display text-base font-semibold text-white">{title}</span>
        <span className="font-mono text-[13px] text-[#A1A1AA]">Click any node to inspect</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {nodes.map((node, index) => {
          const isSelected = selectedId === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={`border p-4 text-left transition-colors ${
                isSelected
                  ? 'border-[#CFF56A] bg-[#CFF56A]/[0.08]'
                  : 'border-white/15 bg-black hover:border-white/40'
              }`}
            >
              <span className="font-mono text-[13px] text-[#CFF56A]">
                0{index + 1} · {node.layer}
              </span>
              <p className="mt-1 font-display text-base font-semibold text-white">{node.label}</p>
              <p className="mt-1 text-sm text-[#A1A1AA]">{node.sublabel}</p>
            </button>
          );
        })}
      </div>

      {selectedNode && (
        <div className="mt-5 border-t border-white/10 pt-4">
          <p className="text-sm font-medium text-white">
            Connections for <span className="text-[#CFF56A]">{selectedNode.label}</span>:
          </p>
          <div className="mt-2 flex flex-wrap gap-3">
            {relatedEdges.map((edge) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              return (
                <span
                  key={`${edge.from}-${edge.to}`}
                  className="inline-flex items-center gap-1.5 font-mono text-[13px] text-[#A1A1AA]"
                >
                  <span>{fromNode?.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#CFF56A]" aria-hidden="true" />
                  <span>{edge.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#CFF56A]" aria-hidden="true" />
                  <span className="text-white">{toNode?.label}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
