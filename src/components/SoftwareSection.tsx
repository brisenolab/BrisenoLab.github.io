import { useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink, Terminal } from 'lucide-react';
import { SOFTWARE_TOOLS, type SoftwareTool } from '../data/labData';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

interface SoftwareSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export default function SoftwareSection({ onNavigate }: SoftwareSectionProps) {
  const [activeToolId, setActiveToolId] = useState<string>(SOFTWARE_TOOLS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTool: SoftwareTool =
    SOFTWARE_TOOLS.find((t) => t.id === activeToolId) ?? SOFTWARE_TOOLS[0];

  const handleCopy = async (tool: SoftwareTool) => {
    try {
      await navigator.clipboard.writeText(tool.codeSnippet);
      setCopiedId(tool.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const renderStatusText = (tool: SoftwareTool) => {
    if (tool.statusTone === 'released') {
      return (
        <span className="font-mono text-xs font-medium text-[#6EE7B7]">
          ● {tool.statusLabel}
        </span>
      );
    }
    if (tool.statusTone === 'development') {
      return (
        <span className="font-mono text-xs font-medium text-[#FCD34D]">
          ◐ {tool.statusLabel}
        </span>
      );
    }
    return (
      <span className="font-mono text-xs font-medium text-[#93C5FD]">
        ◆ {tool.statusLabel}
      </span>
    );
  };

  return (
    <div>
      <SubpageHeader
        variant="navy"
        kicker="Computational Biology & Open Software"
        title="Reproducible tools for virome ecology and environmental telemetry"
        description="All packages and command-line workflows are built for transparent reuse—from HOBO logger quality control to bipartite viral network analysis."
        currentLabel="Software"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-[#0F2547] py-14 text-[#F8FAFC]">
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Tool Selector Strip */}
          <div
            role="tablist"
            aria-label="Briseño Lab software packages"
            className="grid grid-cols-1 gap-3 md:grid-cols-3"
          >
            {SOFTWARE_TOOLS.map((tool) => {
              const isActive = tool.id === activeTool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveToolId(tool.id)}
                  className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'border-[#6EE7B7]/60 bg-[#16335E]'
                      : 'border-white/12 bg-[#132C52]/60 hover:border-white/25 hover:bg-[#16335E]/70'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      {renderStatusText(tool)}
                      <span className="font-mono text-xs text-[#94A3B8]">
                        {tool.language}
                      </span>
                    </div>
                    <h2 className="mt-3 font-serif text-2xl font-semibold text-white">
                      {tool.name}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                      {tool.tagline}
                    </p>
                  </div>
                  <span className="mt-4 font-mono text-xs text-[#93C5FD]">
                    {isActive ? 'Inspecting workflow ↓' : 'Select tool →'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Tool Details + Copyable Code Workspace */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-[#132C52] p-7 lg:col-span-5">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#CBD5E1]">
                  {renderStatusText(activeTool)}
                  <span aria-hidden="true">·</span>
                  <span>{activeTool.language}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeTool.license}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl font-semibold text-white">
                  {activeTool.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#E2E8F0]">
                  {activeTool.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-white/12 pt-5">
                  {activeTool.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#CBD5E1]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6EE7B7]"
                        aria-hidden="true"
                      />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-white/12 pt-5">
                <a
                  href={activeTool.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0F2547] transition-colors hover:bg-[#E2E8F0] whitespace-nowrap shrink-0"
                >
                  View full documentation
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="flex flex-col overflow-hidden rounded-xl border border-white/15 bg-[#09172E] lg:col-span-7">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#0B1C38] px-5 py-3.5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#CBD5E1]">
                  <Terminal className="h-4 w-4 text-[#6EE7B7]" />
                  <span className="font-mono">{activeTool.installTitle}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(activeTool)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs font-medium text-white transition-colors hover:bg-white/15 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedId === activeTool.id ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#6EE7B7]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy snippet
                    </>
                  )}
                </button>
              </div>

              <pre className="flex-1 overflow-x-auto p-6 font-mono text-xs leading-6 text-[#E2E8F0] sm:text-[13px]">
                <code>{activeTool.codeSnippet}</code>
              </pre>
            </div>
          </div>

          {/* Open Science Policy Block */}
          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-white/15 bg-[#132C52]/70 p-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <h3 className="font-serif text-xl font-semibold text-white">
                Open and reproducible research
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                We share source code, documentation, and worked examples whenever
                a tool is ready for public use, clearly distinguishing stable
                releases from active development methods.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Ask about workflows
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
