import { ChevronRight } from 'lucide-react';
import type { PageRoute } from './Navbar';

interface SubpageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  onNavigateHome: () => void;
  currentLabel: string;
  onNavigate?: (route: PageRoute) => void;
  variant?: 'light' | 'navy';
}

export default function SubpageHeader({
  kicker,
  title,
  description,
  onNavigateHome,
  currentLabel,
  variant = 'light',
}: SubpageHeaderProps) {
  const isNavy = variant === 'navy';

  return (
    <div
      className={`border-b py-12 ${
        isNavy
          ? 'border-white/10 bg-[#0B1C38] text-white'
          : 'border-[#DCE2E8] bg-white text-[#0F2547]'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={onNavigateHome}
            className={`font-medium transition-colors cursor-pointer ${
              isNavy
                ? 'text-[#94A3B8] hover:text-white'
                : 'text-[#64748B] hover:text-[#0F2547]'
            }`}
          >
            Home
          </button>
          <ChevronRight
            className={`h-3.5 w-3.5 ${
              isNavy ? 'text-[#64748B]' : 'text-[#94A3B8]'
            }`}
          />
          <span
            className={`font-semibold ${
              isNavy ? 'text-[#6EE7B7]' : 'text-[#1F6A4E]'
            }`}
          >
            {currentLabel}
          </span>
        </nav>

        <p
          className={`mt-5 font-mono text-xs font-medium ${
            isNavy ? 'text-[#6EE7B7]' : 'text-[#1F6A4E]'
          }`}
        >
          {kicker}
        </p>
        <h1
          className={`mt-2 max-w-3xl font-serif text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl ${
            isNavy ? 'text-white' : 'text-[#0F2547]'
          }`}
        >
          {title}
        </h1>
        <p
          className={`mt-4 max-w-2xl text-base leading-relaxed ${
            isNavy ? 'text-[#CBD5E1]' : 'text-[#475569]'
          }`}
        >
          {description}
        </p>
      </div>
    </div>
  );
}
