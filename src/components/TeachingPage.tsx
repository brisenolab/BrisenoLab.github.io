import { BookOpen, CheckCircle2 } from 'lucide-react';
import { COURSES } from '../data/labData';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

interface TeachingPageProps {
  onNavigate: (route: PageRoute) => void;
}

export default function TeachingPage({ onNavigate }: TeachingPageProps) {
  return (
    <div>
      <SubpageHeader
        kicker="Teaching at Penn State"
        title="Virus Ecology & Fundamentals of Phytopathology"
        description="Our courses connect foundational theory with current scientific literature, quantitative data analysis, and collaborative problem-solving across real pathosystems."
        currentLabel="Teaching"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-[#FAFAF8] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {COURSES.map((course) => (
              <article
                key={course.code}
                className="flex flex-col justify-between rounded-xl border border-[#DCE2E8] bg-white p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#64748B]">
                      <span className="font-mono font-semibold text-[#0F2547]">
                        {course.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{course.term}</span>
                    </div>
                    <BookOpen className="h-4 w-4 text-[#1F6A4E]" />
                  </div>

                  <h2 className="mt-3 font-serif text-2xl font-semibold text-[#0F2547]">
                    {course.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {course.summary}
                  </p>

                  <div className="mt-6 border-t border-[#E8EDF2] pt-5">
                    <p className="text-xs font-semibold text-[#0F2547]">
                      Representative Course Modules
                    </p>
                    <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                      {course.modules.map((mod) => (
                        <li key={mod} className="flex items-start gap-2.5">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 border-t border-[#E8EDF2] pt-4">
                  <p className="font-mono text-xs text-[#64748B]">
                    Learning Format: {course.format.join(' · ')}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-xl border border-[#DCE2E8] bg-white p-6">
            <p className="text-xs font-semibold text-[#0F2547]">
              Course-preview notice
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              These previews summarize public-facing course themes. Official
              schedules, grading rubrics, assignments, and university policies are
              provided to enrolled Penn State students through the active Canvas
              course and semester syllabus.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
