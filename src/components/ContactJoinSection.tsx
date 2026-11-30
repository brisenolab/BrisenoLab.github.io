import { useState, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import SubpageHeader from './SubpageHeader';
import type { PageRoute } from './Navbar';

const TOPICS = [
  {
    id: 'research',
    label: 'Research Collaboration',
    detail: 'Joint projects, sequencing & virome ecology',
  },
  {
    id: 'joining',
    label: 'Joining the Lab',
    detail: 'Graduate, undergraduate, postdoc & visiting roles',
  },
  {
    id: 'funding',
    label: 'Grants & Proposals',
    detail: 'USDA, NSF, and grower partnership proposals',
  },
  {
    id: 'diagnostics',
    label: 'Diagnostics & Software',
    detail: 'Sample questions, hoboR, ViNA & BBioinfo',
  },
] as const;

type TopicId = (typeof TOPICS)[number]['id'];

const OPPORTUNITY_TRACKS = [
  {
    title: 'Graduate Students (M.S. & Ph.D.)',
    detail:
      'Develop projects in virome ecology, plant or fungal virus discovery, epidemiology, diagnostics automation, or computational biology.',
  },
  {
    title: 'Undergraduates & Volunteers',
    detail:
      'Hands-on research in sample organization, molecular workflows, diagnostic assays, R data visualization, and sequence analysis.',
  },
  {
    title: 'Postdoctoral & Visiting Scholars',
    detail:
      'Connect expertise across virology, mycology, plant pathology, epidemiology, statistics, or bioinformatics—including fellowship development.',
  },
  {
    title: 'Growers & Diagnostic Partners',
    detail:
      'Collaborative field surveillance and genomics-informed diagnostics for mushroom, berry, ornamental, and forest systems.',
  },
];

interface ContactJoinSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export default function ContactJoinSection({
  onNavigate,
}: ContactJoinSectionProps) {
  const [topic, setTopic] = useState<TopicId>('research');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [institution, setInstitution] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const selectedTopicObj = TOPICS.find((t) => t.id === topic) ?? TOPICS[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError('Please complete your name, email, subject, and message.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:ria5282@psu.edu?subject=${encodeURIComponent(
    `Briseño Lab Inquiry (${selectedTopicObj.label}): ${subject || 'General'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nInstitution: ${institution}\n\n${message}`
  )}`;

  return (
    <div>
      <SubpageHeader
        kicker="Join Us & Contact"
        title="Build the science of connected viromes with us"
        description="We welcome inquiries from prospective graduate students, undergraduates, postdoctoral fellows, growers, and collaborators at Penn State and beyond."
        currentLabel="Join & Contact"
        onNavigateHome={() => onNavigate('home')}
      />

      <section className="bg-[#FAFAF8] py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Opportunity Tracks */}
          <div className="mb-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {OPPORTUNITY_TRACKS.map((track) => (
              <div
                key={track.title}
                className="rounded-xl border border-[#DCE2E8] bg-white p-5"
              >
                <h2 className="font-serif text-base font-semibold text-[#0F2547]">
                  {track.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {track.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Office & Guidance */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-[#0F2547]">
                  Start a conversation
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                  You do not need to arrive with every technical skill. We value
                  intellectual curiosity, reliability, clear communication, and
                  collaborative science.
                </p>

                <div className="mt-7 space-y-4 border-t border-[#DCE2E8] pt-6 text-sm text-[#334155]">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                    <div>
                      <p className="font-semibold text-[#0F2547]">
                        101 Buckhout Laboratory
                      </p>
                      <p className="text-[#475569]">
                        Department of Plant Pathology &amp; Environmental
                        Microbiology, The Pennsylvania State University,
                        University Park, PA 16802
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1F6A4E]" />
                    <div>
                      <p className="font-semibold text-[#0F2547]">Direct Email</p>
                      <a
                        href="mailto:ria5282@psu.edu?subject=Brise%C3%B1o%20Lab%20inquiry"
                        className="font-mono text-xs text-[#1E407C] hover:underline"
                      >
                        ria5282@psu.edu
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-xl border border-[#DCE2E8] bg-white p-5">
                <p className="text-xs font-semibold text-[#0F2547]">
                  Before sending biological samples or large datasets
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                  Please email first with a brief description of the material,
                  the biological question, and any known diagnostic history. Do
                  not ship regulated biological material prior to confirmation.
                </p>
              </div>
            </div>

            {/* Right Interactive Inquiry Form */}
            <div className="rounded-xl border border-[#DCE2E8] bg-white p-7 lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col justify-center py-8">
                  <div className="flex items-center gap-2.5 text-[#1F6A4E]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-serif text-2xl font-semibold text-[#0F2547]">
                      Inquiry prepared for the Briseño Lab
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    Thank you, <strong className="text-[#0F2547]">{name}</strong>.
                    Your{' '}
                    <span className="font-medium">{selectedTopicObj.label}</span>{' '}
                    inquiry is formatted. Open it directly in your email client
                    or edit your details below.
                  </p>

                  <div className="mt-5 rounded-lg border border-[#E8EDF2] bg-[#FAFAF8] p-4 text-xs text-[#334155]">
                    <p>
                      <span className="font-semibold">Topic:</span>{' '}
                      {selectedTopicObj.label}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold">Subject:</span> {subject}
                    </p>
                    <p className="mt-1">
                      <span className="font-semibold">Reply-to:</span> {email}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E407C]"
                    >
                      <Send className="h-4 w-4" />
                      Send via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-lg border border-[#DCE2E8] bg-white px-4 py-2.5 text-sm font-medium text-[#334155] hover:border-[#94A3B8] cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <fieldset>
                    <legend className="text-sm font-semibold text-[#0F2547]">
                      What would you like to discuss?
                    </legend>
                    <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {TOPICS.map((item) => {
                        const active = topic === item.id;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setTopic(item.id)}
                            aria-pressed={active}
                            className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                              active
                                ? 'border-[#1F6A4E] bg-[#F2F8F5]'
                                : 'border-[#DCE2E8] bg-[#FAFAF8] hover:border-[#94A3B8]'
                            }`}
                          >
                            <p className="text-sm font-semibold text-[#0F2547]">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-xs text-[#64748B]">
                              {item.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-[#334155]">
                      Name *
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="mt-1.5 w-full rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-normal text-[#182230] focus:border-[#1E407C] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-[#334155]">
                      Email *
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@institution.edu"
                        className="mt-1.5 w-full rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-normal text-[#182230] focus:border-[#1E407C] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block text-xs font-semibold text-[#334155]">
                      Institution or Organization
                      <input
                        type="text"
                        value={institution}
                        onChange={(e) => setInstitution(e.target.value)}
                        placeholder="University, grower, or agency"
                        className="mt-1.5 w-full rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-normal text-[#182230] focus:border-[#1E407C] focus:bg-white focus:outline-none"
                      />
                    </label>
                    <label className="block text-xs font-semibold text-[#334155]">
                      Short Subject *
                      <input
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g., Ph.D. inquiry — mushroom viromes"
                        className="mt-1.5 w-full rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-normal text-[#182230] focus:border-[#1E407C] focus:bg-white focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="mt-4 block text-xs font-semibold text-[#334155]">
                    Message *
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your research question, background, or collaboration idea..."
                      className="mt-1.5 w-full rounded-lg border border-[#DCE2E8] bg-[#FAFAF8] px-3.5 py-2.5 text-sm font-normal text-[#182230] focus:border-[#1E407C] focus:bg-white focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p
                      role="alert"
                      className="mt-3 text-xs font-medium text-[#B91C1C]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0F2547] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1E407C] cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      Prepare Inquiry
                    </button>
                    <span className="text-xs text-[#64748B]">
                      Prospective students: include intended start term &amp;
                      research interests.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
