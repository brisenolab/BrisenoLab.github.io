import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PEOPLE } from '../data/labData';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

type PeopleFilter = 'all' | 'member' | 'collaborator' | 'opportunity';

interface PeoplePageProps {
  onNavigate: (route: PageRoute) => void;
}

export default function PeoplePage({ onNavigate }: PeoplePageProps) {
  const [peopleFilter, setPeopleFilter] = useState<PeopleFilter>('all');

  const visiblePeople = PEOPLE.filter((person) => {
    if (peopleFilter === 'all') return true;
    return person.group === peopleFilter;
  });

  return (
    <div>
      <SubpageHeader
        kicker="Briseño Lab Directory"
        title="Scientists, students, and interdisciplinary collaborators"
        description="Meet the researchers advancing viral ecology, mycovirology, diagnostics automation, and computational biology at Penn State and partner institutions."
        currentLabel="People"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-[#FAFAF8] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="group"
              aria-label="Filter directory by group"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-[#EBEEF2] p-1 self-start"
            >
              {[
                { id: 'all', label: 'All' },
                { id: 'member', label: 'Lab Members' },
                { id: 'collaborator', label: 'Collaborators' },
                { id: 'opportunity', label: 'Open Roles' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPeopleFilter(tab.id as PeopleFilter)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    peopleFilter === tab.id
                      ? 'bg-white text-[#0F2547] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F2547]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2547] hover:text-[#1F6A4E] cursor-pointer self-start sm:self-auto"
            >
              Inquire about joining the lab
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {visiblePeople.map((person) => (
              <div
                key={person.name}
                className="flex flex-col justify-between rounded-xl border border-[#DCE2E8] bg-white p-6"
              >
                <div>
                  <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                    {person.role}
                  </p>
                  <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#0F2547]">
                    {person.name}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {person.affiliation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {person.focus}
                  </p>
                </div>

                {person.links && person.links.length > 0 && (
                  <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#E8EDF2] pt-3.5">
                    {person.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547] hover:text-[#1F6A4E]"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
