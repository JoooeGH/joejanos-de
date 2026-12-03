import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AVAILABILITY_STATUS, SITE_DOMAIN } from '../data/siteConfig';

interface NavbarProps {
  onNavigateHome: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Downloads', href: '#downloads' },
  { label: 'Connect', href: '#connect' },
];

export function Navbar({ onNavigateHome }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    onNavigateHome();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E4E4E7] bg-[#FFFFFF]/95 backdrop-blur-xs">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <a
            href="#top"
            onClick={handleNavClick}
            className="font-mono text-sm font-semibold tracking-tight text-[#09090B] transition-opacity hover:opacity-75"
          >
            {SITE_DOMAIN}
          </a>

          <span className="hidden items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[11px] text-[#52525B] sm:inline-flex">
            <span
              className="status-pulse h-1.5 w-1.5 rounded-full bg-[#09090B]"
              aria-hidden="true"
            />
            {AVAILABILITY_STATUS}
          </span>
        </div>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleNavClick}
              className="text-sm font-medium text-[#52525B] transition-colors duration-150 hover:text-[#09090B]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-8 w-8 items-center justify-center border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] transition-colors hover:border-[#09090B] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? (
            <X className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E4E4E7] bg-[#FFFFFF] px-4 py-3 md:hidden">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[11px] text-[#52525B]">
            <span
              className="status-pulse h-1.5 w-1.5 rounded-full bg-[#09090B]"
              aria-hidden="true"
            />
            {AVAILABILITY_STATUS}
          </div>
          <nav className="flex flex-col gap-2" aria-label="Mobile Primary">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="border border-transparent py-1.5 text-sm font-medium text-[#52525B] transition-colors hover:text-[#09090B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
