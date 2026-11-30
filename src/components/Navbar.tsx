import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type PageRoute =
  | 'home'
  | 'research'
  | 'software'
  | 'publications'
  | 'people'
  | 'teaching'
  | 'news'
  | 'contact';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'research', label: 'Research' },
  { id: 'software', label: 'Software' },
  { id: 'publications', label: 'Publications' },
  { id: 'people', label: 'People' },
  { id: 'teaching', label: 'Teaching' },
];

export default function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#DCE2E8] bg-[#FAFAF8]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-serif text-xl font-semibold tracking-tight text-[#0F2547] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E407C]"
        >
          Briseño Lab
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.id;
            return (
              <a
                key={item.id}
                href={`#/${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E407C] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-[#1F6A4E] after:transition-all after:duration-200 ${
                  isActive
                    ? 'font-semibold text-[#0F2547] after:w-full'
                    : 'text-[#334155] hover:text-[#0F2547] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('contact')}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E407C] ${
              currentRoute === 'contact'
                ? 'bg-[#1F6A4E] hover:bg-[#18543D]'
                : 'bg-[#0F2547] hover:bg-[#1E407C]'
            }`}
          >
            Join &amp; Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#DCE2E8] bg-white p-2 text-[#0F2547] hover:bg-[#F3F5F7] cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#DCE2E8] bg-[#FAFAF8] px-6 py-4 md:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            {[
              { id: 'home' as PageRoute, label: 'Home' },
              ...NAV_ITEMS,
              { id: 'news' as PageRoute, label: 'News' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#/${item.id === 'home' ? '' : item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.id);
                }}
                className={`py-2 text-sm font-medium ${
                  currentRoute === item.id
                    ? 'font-semibold text-[#1F6A4E]'
                    : 'text-[#182230] hover:text-[#1F6A4E]'
                }`}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => handleLinkClick('contact')}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#0F2547] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1E407C] cursor-pointer"
            >
              Join &amp; Contact
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
