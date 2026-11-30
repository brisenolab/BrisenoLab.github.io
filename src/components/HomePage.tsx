import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import ViromeNetworkExplorer from './ViromeNetworkExplorer';
import {
  LAB_METRICS,
  NEWS_ITEMS,
  PUBLICATIONS,
  RESEARCH_SYSTEMS,
  SOFTWARE_TOOLS,
} from '../data/labData';
import type { PageRoute } from './Navbar';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onSelectSystem: (systemId: string) => void;
  onJumpToPublication: (pubId: string) => void;
}

const METRIC_ROUTES: PageRoute[] = [
  'publications',
  'research',
  'software',
  'teaching',
];

export default function HomePage({
  onNavigate,
  onSelectSystem,
  onJumpToPublication,
}: HomePageProps) {
  const recentPubs = PUBLICATIONS.slice(0, 3);
  const latestNews = NEWS_ITEMS.slice(0, 3);

  return (
    <div>
      {/* Hero Split + 4-Column Quantitative Gateway Strip */}
      <section className="mx-auto max-w-[1200px] px-6 pb-16 pt-12 lg:pt-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <p className="text-xs font-medium text-[#1F6A4E]">
                The Pennsylvania State University · Viral Ecology &amp; Computational Biology
              </p>

              <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#0F2547] sm:text-5xl">
                Virome Connectivity and Host Systems
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
                We investigate how viruses move across agricultural systems and
                natural ecosystems—and how they shape plants, fungi, and
                microbiomes—using comparative genomics, metagenomics,
                diagnostics automation, and ecological network modeling.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E407C] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Research
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex items-center justify-center rounded-lg border border-[#0F2547]/25 bg-white px-5 py-3 text-sm font-semibold text-[#0F2547] transition-colors hover:border-[#0F2547] hover:bg-[#F3F5F7] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Join the Lab
                </button>
              </div>
            </div>

            <div className="mt-10 border-t border-[#DCE2E8] pt-5 text-xs leading-relaxed text-[#475569]">
              <p>
                Led by{' '}
                <strong className="font-semibold text-[#0F2547]">
                  Dr. Ricardo I. Alcalá Briseño
                </strong>
                , Assistant Professor of Viral Ecology · Department of Plant
                Pathology &amp; Environmental Microbiology, One Health Microbiome
                Center &amp; Plant Sciences Institute.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <ViromeNetworkExplorer onSelectSystem={onSelectSystem} />
          </div>
        </div>

        {/* Interactive 4-Column Quantitative Strip linking directly to Subsites */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-[#DCE2E8] rounded-xl border border-[#DCE2E8] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {LAB_METRICS.map((metric, idx) => (
            <button
              key={metric.unit}
              type="button"
              onClick={() => onNavigate(METRIC_ROUTES[idx])}
              className="group p-5 text-left transition-colors hover:bg-[#F8FAFC] sm:p-6 cursor-pointer"
            >
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-2xl font-semibold text-[#0F2547] tabular-nums sm:text-3xl">
                  {metric.value}
                </p>
                <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#1F6A4E]" />
              </div>
              <p className="mt-1 text-sm font-semibold text-[#1F6A4E]">
                {metric.unit}
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">{metric.detail}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Research Systems Gateway Strip */}
      <section className="border-t border-[#DCE2E8] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                Research Subsite
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F2547] sm:text-3xl">
                Focal Study Systems
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('research')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer self-start sm:self-auto"
            >
              Open full Research page
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {RESEARCH_SYSTEMS.map((sys) => (
              <button
                key={sys.id}
                type="button"
                onClick={() => onSelectSystem(sys.id)}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE2E8] bg-[#FAFAF8] text-left transition-colors hover:border-[#94A3B8] hover:bg-white cursor-pointer"
              >
                <div>
                  <div className="h-40 w-full overflow-hidden bg-[#E2E8F0]">
                    <img
                      src={sys.image}
                      alt={sys.imageAlt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-mono text-xs text-[#1F6A4E]">
                      System {sys.index}
                    </p>
                    <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#0F2547]">
                      {sys.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#475569]">
                      {sys.subtitle}
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#E8EDF2] px-5 py-3 text-xs font-semibold text-[#0F2547] group-hover:text-[#1F6A4E]">
                  Inspect system →
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Software & News Dual Gateway */}
      <section className="border-t border-[#DCE2E8] bg-[#FAFAF8] py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-12">
          {/* Software Teaser */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                  Software Subsite
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F2547]">
                  Open-Source Tools
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('software')}
                className="text-xs font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer"
              >
                All tools →
              </button>
            </div>

            <div className="mt-6 space-y-3">
              {SOFTWARE_TOOLS.map((tool) => (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => onNavigate('software')}
                  className="block w-full rounded-xl border border-[#DCE2E8] bg-white p-5 text-left transition-colors hover:border-[#0F2547]/40 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-semibold text-[#0F2547]">
                      {tool.name}
                    </h3>
                    <span className="font-mono text-xs text-[#1F6A4E]">
                      {tool.statusLabel}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
                    {tool.tagline}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Latest News Teaser */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                  News Subsite
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F2547]">
                  Latest Lab Dispatch
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('news')}
                className="text-xs font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer"
              >
                Read all news →
              </button>
            </div>

            <div className="mt-6 divide-y divide-[#E8EDF2] rounded-xl border border-[#DCE2E8] bg-white px-6">
              {latestNews.map((item) => (
                <article key={item.id} className="py-5">
                  <div className="flex items-center gap-2 font-mono text-xs text-[#64748B]">
                    <Calendar className="h-3.5 w-3.5 text-[#1F6A4E]" />
                    <span className="font-semibold text-[#0F2547]">
                      {item.date}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.locationOrTag}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#0F2547]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#475569]">
                    {item.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent 2026 Publications Teaser */}
      <section className="border-t border-[#DCE2E8] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                Publications Subsite
              </p>
              <h2 className="mt-1.5 font-serif text-2xl font-semibold text-[#0F2547] sm:text-3xl">
                Recent 2026 Publications
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('publications')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer self-start sm:self-auto"
            >
              Browse all 33 works
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {recentPubs.map((pub) => (
              <div
                key={pub.id}
                className="flex flex-col justify-between rounded-xl border border-[#DCE2E8] bg-[#FAFAF8] p-6"
              >
                <div>
                  <p className="font-mono text-xs text-[#1F6A4E]">
                    {pub.year} · {pub.journal}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#0F2547]">
                    {pub.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#475569]">
                    {pub.authors}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E8EDF2] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onJumpToPublication(pub.id)}
                    className="text-xs font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer"
                  >
                    Cite &amp; inspect →
                  </button>
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#475569] hover:text-[#0F2547]"
                  >
                    DOI
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
