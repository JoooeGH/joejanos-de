import { SITE_DOMAIN } from '../data/siteConfig';
import type { LegalView } from './LegalModal';

interface FooterProps {
  onOpenLegal: (view: LegalView) => void;
  onOpenCookieNotice: () => void;
}

export function Footer({ onOpenLegal, onOpenCookieNotice }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#E4E4E7] bg-[#FFFFFF]">
      <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div className="font-mono text-xs text-[#52525B]">© 2026 {SITE_DOMAIN}</div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs">
          <button
            type="button"
            onClick={() => onOpenLegal('imprint')}
            className="text-[#52525B] transition-colors hover:text-[#09090B]"
          >
            Imprint
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="text-[#52525B] transition-colors hover:text-[#09090B]"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={onOpenCookieNotice}
            className="text-[#52525B] transition-colors hover:text-[#09090B]"
          >
            Cookie Info
          </button>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#09090B] transition-opacity hover:opacity-70"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
