import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, Search } from 'lucide-react';
import { PUBLICATIONS, type Publication } from '../data/labData';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

interface PublicationsSectionProps {
  highlightedPubId: string | null;
  onNavigate: (route: PageRoute) => void;
}

const CATEGORIES = [
  'All',
  '2026',
  'Virome Ecology',
  'Mycoviruses',
  'Forest Pathology',
  'Plant Biosecurity',
] as const;

type FilterOption = (typeof CATEGORIES)[number];

export default function PublicationsSection({
  highlightedPubId,
  onNavigate,
}: PublicationsSectionProps) {
  const [filter, setFilter] = useState<FilterOption>('All');
  const [query, setQuery] = useState('');
  const [copiedBibtexId, setCopiedBibtexId] = useState<string | null>(null);
  const [expandedBibId, setExpandedBibId] = useState<string | null>(
    highlightedPubId
  );

  const filteredPubs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      const matchesFilter =
        filter === 'All'
          ? true
          : filter === '2026'
          ? pub.year === 2026
          : pub.category === filter;

      const matchesQuery =
        !q ||
        pub.title.toLowerCase().includes(q) ||
        pub.authors.toLowerCase().includes(q) ||
        pub.journal.toLowerCase().includes(q) ||
        pub.summary.toLowerCase().includes(q);

      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  const handleCopyBibtex = async (pub: Publication) => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedBibtexId(pub.id);
      setTimeout(() => setCopiedBibtexId(null), 1800);
    } catch {
      setCopiedBibtexId(null);
    }
  };

  return (
    <div>
      <SubpageHeader
        kicker="Selected Bibliography (2011–2026)"
        title="Peer-reviewed articles, reviews, and chapters"
        description="33 peer-reviewed works spanning virome ecology, plant pathology, disease ecology, microbial communities, genomics, and computational biology."
        currentLabel="Publications"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-wrap items-center gap-4 text-sm font-medium">
            <a
              href="https://scholar.google.com/citations?hl=en&user=SkBxudIAAAAJ"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#0F2547] hover:text-[#1F6A4E]"
            >
              Google Scholar
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <a
              href="https://orcid.org/0000-0002-7031-2195"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#0F2547] hover:text-[#1F6A4E]"
            >
              ORCID
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <span className="text-[#CBD5E1]" aria-hidden="true">
              ·
            </span>
            <a
              href="https://pure.psu.edu/en/persons/ricardo-alcal%C3%A1-brise%C3%B1o/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#0F2547] hover:text-[#1F6A4E]"
            >
              Penn State Research Profile
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Filter & Search Bar */}
          <div className="mt-6 flex flex-col gap-4 border-y border-[#E8EDF2] py-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter publications by topic or year"
              className="flex flex-wrap items-center gap-1 rounded-lg bg-[#F3F5F7] p-1"
            >
              {CATEGORIES.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#0F2547] shadow-xs'
                        : 'text-[#475569] hover:text-[#0F2547]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, journal..."
                aria-label="Search publications"
                className="w-full rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] py-2 pl-9 pr-3 text-sm text-[#182230] placeholder:text-[#94A3B8] focus:border-[#1E407C] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Publication List */}
          {filteredPubs.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-lg text-[#0F2547]">
                No publications match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFilter('All');
                  setQuery('');
                }}
                className="mt-3 text-sm font-semibold text-[#1F6A4E] hover:underline cursor-pointer"
              >
                Reset publication filters
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#E8EDF2]">
              {filteredPubs.map((pub) => {
                const isHighlighted = highlightedPubId === pub.id;
                const isExpanded = expandedBibId === pub.id;

                return (
                  <article
                    key={pub.id}
                    id={`pub-${pub.id}`}
                    className={`py-6 transition-colors ${
                      isHighlighted ? 'bg-[#F3F6FA] -mx-4 px-4 rounded-lg' : ''
                    }`}
                  >
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                          <span className="font-mono font-semibold text-[#0F2547] tabular-nums">
                            {pub.year}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-medium text-[#1F6A4E]">
                            {pub.journal}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pub.category}</span>
                        </div>

                        <h2 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#0F2547]">
                          <a
                            href={pub.doi}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-[#1E407C] hover:underline"
                          >
                            {pub.title}
                          </a>
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {formatAuthors(pub.authors)}
                        </p>

                        <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                          {pub.summary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 shrink-0 lg:pt-1">
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedBibId(isExpanded ? null : pub.id)
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3 py-2 text-xs font-medium text-[#334155] hover:border-[#94A3B8] hover:text-[#0F2547] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {isExpanded ? 'Hide BibTeX' : 'BibTeX'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopyBibtex(pub)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3 py-2 text-xs font-medium text-[#334155] hover:border-[#94A3B8] hover:text-[#0F2547] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {copiedBibtexId === pub.id ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#1F6A4E]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Cite
                            </>
                          )}
                        </button>

                        <a
                          href={pub.doi}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2547] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1E407C] whitespace-nowrap shrink-0"
                        >
                          DOI
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>

                    {isExpanded && (
                      <pre className="mt-4 overflow-x-auto rounded-lg border border-[#DCE2E8] bg-[#F8FAFC] p-4 font-mono text-xs leading-relaxed text-[#334155]">
                        <code>{pub.bibtex}</code>
                      </pre>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function formatAuthors(authors: string) {
  const target = 'Alcalá Briseño, R. I.';
  if (!authors.includes(target)) return authors;
  const parts = authors.split(target);
  return (
    <>
      {parts[0]}
      <strong className="font-semibold text-[#0F2547]">{target}</strong>
      {parts.slice(1).join(target)}
    </>
  );
}
