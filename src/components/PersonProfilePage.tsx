import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronRight,
  FlaskConical,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PEOPLE, type Person } from '../data/labData';
import type { PageRoute } from './Navbar';

interface PersonProfilePageProps {
  person: Person;
  onNavigate: (route: PageRoute) => void;
  onSelectPerson: (slug: string) => void;
}

function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.\s+)/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export default function PersonProfilePage({
  person,
  onNavigate,
  onSelectPerson,
}: PersonProfilePageProps) {
  const profile = person.profile;
  const siblingProfiles = PEOPLE.filter(
    (entry) => entry.slug && entry.profile && entry.slug !== person.slug
  );

  return (
    <div>
      {/* Header with Home > People > Name breadcrumb */}
      <div className="border-b border-[#DCE2E8] bg-white py-12 text-[#0F2547]">
        <div className="mx-auto max-w-[1200px] px-6">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-medium text-[#64748B] transition-colors hover:text-[#0F2547] cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            <button
              type="button"
              onClick={() => onNavigate('people')}
              className="font-medium text-[#64748B] transition-colors hover:text-[#0F2547] cursor-pointer"
            >
              People
            </button>
            <ChevronRight className="h-3.5 w-3.5 text-[#94A3B8]" />
            <span className="font-semibold text-[#1F6A4E]">{person.name}</span>
          </nav>

          <div className="mt-7 flex flex-col gap-7 sm:flex-row sm:items-center">
            {person.photo ? (
              <div className="h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[#DCE2E8] bg-[#F3F5F7] sm:h-36 sm:w-36">
                <img
                  src={person.photo}
                  alt={person.photoAlt ?? person.name}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : (
              <div
                aria-hidden="true"
                className="flex h-28 w-28 shrink-0 items-center justify-center rounded-2xl border border-[#DCE2E8] bg-[#F2F8F5] font-serif text-3xl font-semibold text-[#1F6A4E] sm:h-32 sm:w-32"
              >
                {getInitials(person.name)}
              </div>
            )}

            <div>
              <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                {person.role}
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#0F2547] sm:text-4xl lg:text-5xl">
                {person.name}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base">
                {person.affiliation}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="bg-[#FAFAF8] py-14">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 lg:grid-cols-12">
          {/* Sidebar: Contact, Advisor, Links, Research Interests */}
          <aside className="space-y-6 lg:col-span-4">
            {(profile?.office || profile?.email || profile?.advisor || (person.links && person.links.length > 0)) && (
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-[#0F2547]">
                  Contact &amp; Details
                </h2>

                <div className="mt-4 space-y-3.5 text-sm text-[#334155]">
                  {profile?.office && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                      <div>
                        <p className="text-xs font-semibold text-[#64748B]">Office</p>
                        <p>{profile.office}</p>
                      </div>
                    </div>
                  )}

                  {profile?.email && (
                    <div className="flex items-start gap-2.5">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                      <div>
                        <p className="text-xs font-semibold text-[#64748B]">Email</p>
                        <a
                          href={`mailto:${profile.email}`}
                          className="font-mono text-xs text-[#1E407C] hover:underline"
                        >
                          {profile.email}
                        </a>
                      </div>
                    </div>
                  )}

                  {profile?.advisor && (
                    <div className="flex items-start gap-2.5">
                      <UserCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                      <div>
                        <p className="text-xs font-semibold text-[#64748B]">Mentorship</p>
                        <p className="text-xs leading-relaxed text-[#334155]">
                          {profile.advisor}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {person.links && person.links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#E8EDF2] pt-4">
                    {person.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3 py-1.5 text-xs font-semibold text-[#0F2547] transition-colors hover:border-[#1F6A4E] hover:text-[#1F6A4E]"
                      >
                        {link.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {profile?.researchInterests && profile.researchInterests.length > 0 && (
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-6">
                <h2 className="font-serif text-lg font-semibold text-[#0F2547]">
                  Research Interests
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {profile.researchInterests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-md border border-[#DCE2E8] bg-[#FAFAF8] px-2.5 py-1 text-xs font-medium text-[#334155]"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => onNavigate('people')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE2E8] bg-white px-4 py-3 text-sm font-semibold text-[#0F2547] transition-colors hover:border-[#94A3B8] hover:text-[#1F6A4E] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to People Directory
            </button>
          </aside>

          {/* Main Profile Sections */}
          <div className="space-y-8 lg:col-span-8">
            <div className="rounded-xl border border-[#DCE2E8] bg-white p-7">
              <div className="flex items-center gap-2 text-[#1F6A4E]">
                <BookOpen className="h-4 w-4" />
                <h2 className="font-serif text-2xl font-semibold text-[#0F2547]">
                  Biography
                </h2>
              </div>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                {(profile?.bio ?? [person.focus]).map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {profile?.currentResearch && (
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-7">
                <div className="flex items-center gap-2 text-[#1F6A4E]">
                  <FlaskConical className="h-4 w-4" />
                  <h2 className="font-serif text-2xl font-semibold text-[#0F2547]">
                    Current Research
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {profile.currentResearch.summary}
                </p>
                <ul className="mt-4 space-y-2.5 border-t border-[#E8EDF2] pt-4 text-sm text-[#334155]">
                  {profile.currentResearch.projects.map((project) => (
                    <li key={project} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1F6A4E]"
                      />
                      <span>{project}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {profile?.education && profile.education.length > 0 && (
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-7">
                <div className="flex items-center gap-2 text-[#1F6A4E]">
                  <GraduationCap className="h-4 w-4" />
                  <h2 className="font-serif text-2xl font-semibold text-[#0F2547]">
                    Education
                  </h2>
                </div>
                <div className="mt-5 divide-y divide-[#E8EDF2]">
                  {profile.education.map((edu) => (
                    <div
                      key={`${edu.institution}-${edu.degree}`}
                      className="py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-lg font-semibold text-[#0F2547]">
                          {edu.degree}
                        </h3>
                        {edu.period && (
                          <span className="font-mono text-xs font-medium text-[#1F6A4E]">
                            {edu.period}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-[#475569]">
                        {edu.institution}
                      </p>
                      {edu.details && (
                        <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                          {edu.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profile?.outreach && (
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-7">
                <div className="flex items-center gap-2 text-[#1F6A4E]">
                  <Sparkles className="h-4 w-4" />
                  <h2 className="font-serif text-2xl font-semibold text-[#0F2547]">
                    Outreach &amp; Science Communication
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                  {profile.outreach}
                </p>
              </div>
            )}

            {siblingProfiles.length > 0 && (
              <div className="rounded-xl border border-[#DCE2E8] bg-white p-7">
                <p className="font-mono text-xs font-medium text-[#1F6A4E]">
                  Lab Profiles
                </p>
                <h2 className="mt-1 font-serif text-xl font-semibold text-[#0F2547]">
                  Other Students &amp; Staff
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {siblingProfiles.map((member) => (
                    <button
                      key={member.slug}
                      type="button"
                      onClick={() => onSelectPerson(member.slug!)}
                      className="group flex flex-col justify-between rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] p-4 text-left transition-colors hover:border-[#1F6A4E] hover:bg-white cursor-pointer"
                    >
                      <div>
                        <p className="font-serif text-base font-semibold text-[#0F2547] group-hover:text-[#1F6A4E]">
                          {member.name}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs text-[#64748B]">
                          {member.role}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#0F2547] group-hover:text-[#1F6A4E]">
                        View profile
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
