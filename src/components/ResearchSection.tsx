import { useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  DISCIPLINARY_THEMES,
  PUBLICATIONS,
  RESEARCH_SYSTEMS,
} from '../data/labData';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

interface ResearchSectionProps {
  activeSystemId: string;
  onSelectSystem: (id: string) => void;
  onJumpToPublication: (pubId: string) => void;
  onNavigate: (route: PageRoute) => void;
}

export default function ResearchSection({
  activeSystemId,
  onSelectSystem,
  onJumpToPublication,
  onNavigate,
}: ResearchSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeSystem =
    RESEARCH_SYSTEMS.find((s) => s.id === activeSystemId) ?? RESEARCH_SYSTEMS[0];

  const linkedPub = PUBLICATIONS.find(
    (p) => p.id === activeSystem.linkedPublicationId
  );

  return (
    <div>
      <SubpageHeader
        kicker="Research Program"
        title="Four focal pathosystems across agriculture and forests"
        description="We pair field epidemiology and diagnostic automation with comparative genomics to understand how viruses connect hosts across landscapes."
        currentLabel="Research"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-[#FAFAF8] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Interactive System Selector */}
          <div
            role="tablist"
            aria-label="Research study systems"
            className="grid grid-cols-1 gap-2 rounded-xl border border-[#DCE2E8] bg-[#F3F5F7] p-1.5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {RESEARCH_SYSTEMS.map((sys) => {
              const active = sys.id === activeSystem.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectSystem(sys.id)}
                  className={`flex items-center gap-2.5 rounded-lg px-4 py-3 text-left transition-colors duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-[#0F2547] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F2547]'
                  }`}
                >
                  <span className="font-mono text-xs font-semibold text-[#1F6A4E] tabular-nums shrink-0">
                    {sys.index}
                  </span>
                  <span className="truncate text-sm font-semibold">
                    {sys.title
                      .replace('Epidemiology of ', '')
                      .replace(' & Agro-Ecosystem Virome Connectivity', ' Viromes')
                      .replace(' & Forest Pathology', ' & Forests')
                      .replace(' & Ornamental Diagnostics', ' Diagnostics')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active System Detail Split */}
          <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="flex flex-col justify-between rounded-xl border border-[#DCE2E8] bg-white p-7 lg:col-span-7">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                  <span className="font-mono font-medium text-[#1F6A4E]">
                    System {activeSystem.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="italic">{activeSystem.hostSpecies}</span>
                </div>

                <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0F2547] sm:text-3xl">
                  {activeSystem.title}
                </h2>
                <p className="mt-1.5 text-sm font-medium text-[#1E407C]">
                  {activeSystem.subtitle}
                </p>

                <p className="mt-4 text-base leading-relaxed text-[#334155]">
                  {activeSystem.summary}
                </p>

                <div className="mt-6 border-t border-[#E8EDF2] pt-5">
                  <p className="text-xs font-semibold tracking-wide text-[#0F2547]">
                    Key Research Questions &amp; Objectives
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {activeSystem.focusPoints.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-[#E8EDF2] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#475569]">
                  <span className="font-semibold text-[#0F2547]">Methods:</span>
                  {activeSystem.methods.map((method, idx) => (
                    <span key={method}>
                      {method}
                      {idx < activeSystem.methods.length - 1 && (
                        <span className="ml-2 text-[#94A3B8]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                {linkedPub && (
                  <button
                    type="button"
                    onClick={() => onJumpToPublication(linkedPub.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2547] hover:text-[#1F6A4E] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read {linkedPub.year} paper
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <figure className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE2E8] bg-white lg:col-span-5">
              <div className="relative flex-1 bg-[#F1F5F9]">
                {!failedImages[activeSystem.id] ? (
                  <img
                    src={activeSystem.image}
                    alt={activeSystem.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({
                        ...prev,
                        [activeSystem.id]: true,
                      }))
                    }
                    className="h-72 w-full object-cover lg:h-full"
                  />
                ) : (
                  <div className="flex h-72 w-full flex-col items-center justify-center bg-gradient-to-br from-[#EEF2F6] to-[#E2E8F0] p-8 text-center lg:h-full">
                    <span className="font-mono text-xs text-[#1F6A4E]">
                      System {activeSystem.index}
                    </span>
                    <p className="mt-2 font-serif text-lg font-medium text-[#0F2547]">
                      {activeSystem.title}
                    </p>
                  </div>
                )}
              </div>
              <figcaption className="border-t border-[#E8EDF2] bg-white px-5 py-3.5 font-serif text-xs italic text-[#475569]">
                {activeSystem.imageCaption}
              </figcaption>
            </figure>
          </div>

          {/* Six Disciplinary Pillars */}
          <div className="mt-16 border-t border-[#DCE2E8] pt-12">
            <h2 className="font-serif text-2xl font-semibold text-[#0F2547]">
              Disciplinary Foundations
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {DISCIPLINARY_THEMES.map((theme, idx) => (
                <div key={theme.title} className="border-t border-[#E2E8F0] pt-4">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#64748B] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-serif text-lg font-semibold text-[#0F2547]">
                      {theme.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {theme.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Callout Strip */}
          <div className="mt-14 flex flex-col gap-4 rounded-xl border border-[#DCE2E8] bg-white p-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold text-[#0F2547]">
                Work with us on emerging disease or diagnostics
              </h2>
              <p className="mt-1 text-sm text-[#475569]">
                We collaborate with growers, diagnostic clinics, agencies, and academic teams.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E407C] whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Discuss a research question
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
