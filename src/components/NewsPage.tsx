import { ArrowUpRight, Calendar } from 'lucide-react';
import { NEWS_ITEMS } from '../data/labData';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

interface NewsPageProps {
  onNavigate: (route: PageRoute) => void;
}

export default function NewsPage({ onNavigate }: NewsPageProps) {
  return (
    <div>
      <SubpageHeader
        kicker="Lab Dispatch"
        title="News, meetings, and milestones"
        description="Updates from the Briseño Lab at Penn State—new lab members, conference talks, student fellowships, and emerging research."
        currentLabel="News"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-[#FAFAF8] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="divide-y divide-[#E8EDF2] rounded-xl border border-[#DCE2E8] bg-white px-7">
            {NEWS_ITEMS.map((item) => (
              <article key={item.id} className="py-7">
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-8">
                  <div className="w-44 shrink-0">
                    <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-[#0F2547] tabular-nums">
                      <Calendar className="h-3.5 w-3.5 text-[#1F6A4E]" />
                      <span>{item.date}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#64748B]">
                      {item.locationOrTag}
                    </p>
                  </div>

                  <div className="flex-1">
                    <h2 className="font-serif text-xl font-semibold text-[#0F2547]">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {item.summary}
                    </p>
                    {item.linkUrl && (
                      <a
                        href={item.linkUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E407C] hover:text-[#1F6A4E]"
                      >
                        {item.linkLabel}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
