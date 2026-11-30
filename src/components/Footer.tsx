import { ExternalLink } from 'lucide-react';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#1E3A63] bg-[#0B1C38] py-14 text-[#CBD5E1]">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-semibold text-white">
              Briseño Lab
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              Department of Plant Pathology &amp; Environmental Microbiology,
              One Health Microbiome Center, and Plant Sciences Institute at
              The Pennsylvania State University.
            </p>
            <p className="mt-4 font-mono text-xs text-[#94A3B8]">
              101 Buckhout Laboratory · University Park, PA 16802
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-white">
              Subsites
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm sm:grid-cols-1">
              {[
                { id: 'home' as PageRoute, label: 'Home' },
                { id: 'research' as PageRoute, label: 'Research' },
                { id: 'software' as PageRoute, label: 'Software' },
                { id: 'publications' as PageRoute, label: 'Publications' },
                { id: 'people' as PageRoute, label: 'People' },
                { id: 'teaching' as PageRoute, label: 'Teaching' },
                { id: 'news' as PageRoute, label: 'Lab News' },
                { id: 'contact' as PageRoute, label: 'Join & Contact' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#/${link.id === 'home' ? '' : link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-[#94A3B8] transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-white">
              Academic Profiles &amp; Support
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://orcid.org/0000-0002-7031-2195"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-white"
                >
                  ORCID (0000-0002-7031-2195)
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholar.google.com/citations?hl=en&user=SkBxudIAAAAJ"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-white"
                >
                  Google Scholar
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://pure.psu.edu/en/persons/ricardo-alcal%C3%A1-brise%C3%B1o/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-white"
                >
                  Penn State Pure Profile
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://brisenolab.github.io/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#94A3B8] hover:text-white"
                >
                  Original GitHub Pages Site
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Research supported by The Pennsylvania State University and the
            USDA-NIFA Specialty Crop Research Initiative (SCRI).
          </p>
          <p>© {new Date().getFullYear()} Briseño Lab</p>
        </div>
      </div>
    </footer>
  );
}
