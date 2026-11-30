import { useState } from 'react';
import { ArrowUpRight, Network, Microscope } from 'lucide-react';
import {
  GENERATED_IMAGES,
  VIROME_NETWORK_EDGES,
  VIROME_NETWORK_NODES,
  type NetworkNode,
} from '../data/labData';

interface ViromeNetworkExplorerProps {
  onSelectSystem: (systemId: string) => void;
}

export default function ViromeNetworkExplorer({ onSelectSystem }: ViromeNetworkExplorerProps) {
  const [viewMode, setViewMode] = useState<'network' | 'lab'>('network');
  const [selectedId, setSelectedId] = useState<string>('agaricus');
  const [imgError, setImgError] = useState(false);

  const selectedNode: NetworkNode =
    VIROME_NETWORK_NODES.find((n) => n.id === selectedId) ?? VIROME_NETWORK_NODES[0];

  const connectedEdges = VIROME_NETWORK_EDGES.filter(
    (e) => e.source === selectedNode.id || e.target === selectedNode.id
  );
  const connectedIds = new Set(
    connectedEdges.flatMap((e) => [e.source, e.target])
  );

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#DCE2E8] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EDF2] pb-3.5">
        <div>
          <p className="font-mono text-xs font-medium text-[#1F6A4E]">
            ViNA Interactive Model
          </p>
          <p className="text-xs text-[#64748B]">
            Click any host or viral guild node to inspect lab connectivity
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Hero showcase view"
          className="inline-flex items-center gap-1 rounded-lg bg-[#F1F4F7] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'network'}
            onClick={() => setViewMode('network')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'network'
                ? 'bg-white text-[#0F2547] shadow-xs'
                : 'text-[#475569] hover:text-[#0F2547]'
            }`}
          >
            <Network className="h-3.5 w-3.5" />
            Network Graph
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'lab'}
            onClick={() => setViewMode('lab')}
            className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'lab'
                ? 'bg-white text-[#0F2547] shadow-xs'
                : 'text-[#475569] hover:text-[#0F2547]'
            }`}
          >
            <Microscope className="h-3.5 w-3.5" />
            Lab Bench
          </button>
        </div>
      </div>

      {viewMode === 'network' ? (
        <div className="my-3 flex-1">
          <div className="relative overflow-hidden rounded-lg border border-[#E8EDF2] bg-[#F8FAFC]">
            <svg
              viewBox="0 0 460 340"
              className="h-[260px] w-full select-none sm:h-[290px]"
              role="img"
              aria-label="Interactive bipartite virome connectivity network linking plant and fungal hosts to viral communities"
            >
              {/* Subtle coordinate grid lines */}
              <defs>
                <pattern id="lab-grid" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path
                    d="M 32 0 L 0 0 0 32"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="0.6"
                  />
                </pattern>
              </defs>
              <rect width="460" height="340" fill="url(#lab-grid)" />

              {/* Edges */}
              {VIROME_NETWORK_EDGES.map((edge) => {
                const src = VIROME_NETWORK_NODES.find((n) => n.id === edge.source);
                const tgt = VIROME_NETWORK_NODES.find((n) => n.id === edge.target);
                if (!src || !tgt) return null;
                const isActive =
                  edge.source === selectedNode.id || edge.target === selectedNode.id;

                return (
                  <line
                    key={`${edge.source}-${edge.target}`}
                    x1={src.x}
                    y1={src.y}
                    x2={tgt.x}
                    y2={tgt.y}
                    stroke={isActive ? '#1F6A4E' : '#CBD5E1'}
                    strokeWidth={isActive ? 2.25 : 1.25}
                    strokeDasharray={isActive ? undefined : '4 3'}
                    className="transition-all duration-200"
                  />
                );
              })}

              {/* Nodes */}
              {VIROME_NETWORK_NODES.map((node) => {
                const isSelected = node.id === selectedNode.id;
                const isNeighbor = connectedIds.has(node.id);
                const isViral = node.group === 'viral';

                const fill = isSelected
                  ? '#0F2547'
                  : isViral
                  ? '#1F6A4E'
                  : '#FFFFFF';
                const stroke = isSelected
                  ? '#0F2547'
                  : isNeighbor
                  ? '#1F6A4E'
                  : '#94A3B8';

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => setSelectedId(node.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(node.id);
                      }
                    }}
                    tabIndex={0}
                    role="button"
                    aria-pressed={isSelected}
                    aria-label={`${node.label}${node.scientificName ? ` (${node.scientificName})` : ''}`}
                    className="cursor-pointer focus:outline-none"
                  >
                    {isSelected && (
                      <circle
                        r={isViral ? 27 : 24}
                        fill="none"
                        stroke="#1E407C"
                        strokeWidth={1.5}
                        strokeOpacity={0.35}
                      />
                    )}
                    <circle
                      r={isViral ? 20 : 17}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isSelected ? 2.5 : 1.75}
                    />
                    <text
                      y={4}
                      textAnchor="middle"
                      className="font-mono text-[9.5px] font-semibold"
                      fill={isSelected || isViral ? '#FFFFFF' : '#0F2547'}
                    >
                      {isViral ? 'RNA/ds' : 'HOST'}
                    </text>

                    {/* Label pill-free */}
                    <text
                      y={node.y > 220 ? 33 : -26}
                      textAnchor="middle"
                      className="text-[11px] font-semibold"
                      fill={isSelected ? '#0F2547' : '#334155'}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-3.5 rounded-lg border border-[#E8EDF2] bg-[#FAFAF8] p-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="font-serif text-base font-semibold text-[#0F2547]">
                  {selectedNode.label}
                </h3>
                {selectedNode.scientificName && (
                  <p className="text-xs italic text-[#475569]">
                    {selectedNode.scientificName}
                  </p>
                )}
              </div>
              <span className="font-mono text-xs text-[#64748B] tabular-nums">
                {connectedEdges.length} active links
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#334155]">
              {selectedNode.summary}
            </p>
            <p className="mt-1.5 text-xs text-[#1F6A4E] font-medium">
              {selectedNode.keyFinding}
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-4 pt-2 border-t border-[#E8EDF2]">
              <button
                type="button"
                onClick={() => onSelectSystem(selectedNode.linkedSystemId)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer"
              >
                Inspect research system
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              {selectedNode.linkedDoi && (
                <a
                  href={selectedNode.linkedDoi}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#475569] hover:text-[#0F2547]"
                >
                  Related publication
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="my-3 flex flex-1 flex-col justify-between">
          <div className="relative overflow-hidden rounded-lg border border-[#E8EDF2] bg-[#F1F5F9]">
            {!imgError ? (
              <img
                src={GENERATED_IMAGES.genomics}
                alt="Briseño Lab molecular plant virology and computational genomics workspace"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-[290px] w-full object-cover"
              />
            ) : (
              <div className="flex h-[290px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#EEF2F6] to-[#E2E8F0] p-6 text-center">
                <Microscope className="h-8 w-8 text-[#0F2547]" />
                <p className="mt-2 font-serif text-base font-medium text-[#0F2547]">
                  Plant Virology &amp; Genomics Bench
                </p>
                <p className="mt-1 text-xs text-[#475569]">
                  101 Buckhout Laboratory · The Pennsylvania State University
                </p>
              </div>
            )}
          </div>
          <div className="mt-3.5 rounded-lg border border-[#E8EDF2] bg-[#FAFAF8] p-4">
            <p className="font-mono text-xs text-[#64748B]">
              101 Buckhout Laboratory · Penn State University Park
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
              Wet-lab nucleic acid extraction, PCR diagnostic validation, and high-throughput
              metatranscriptomic sequencing integrated directly with R and command-line ecological
              network pipelines.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
