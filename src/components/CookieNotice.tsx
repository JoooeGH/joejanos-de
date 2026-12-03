import { ShieldCheck, X } from 'lucide-react';

interface CookieNoticeProps {
  visible: boolean;
  onAcknowledge: () => void;
  onOpenPrivacy: () => void;
}

export function CookieNotice({ visible, onAcknowledge, onOpenPrivacy }: CookieNoticeProps) {
  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Privacy Notice"
      className="fixed right-4 bottom-4 z-40 w-[calc(100vw-2rem)] max-w-sm border border-[#E4E4E7] bg-[#FFFFFF] p-4 shadow-sm"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#09090B]" strokeWidth={1.5} />
          <h2 className="font-mono text-xs font-semibold text-[#09090B]">
            Cookie &amp; Privacy Notice
          </h2>
        </div>

        <button
          type="button"
          onClick={onAcknowledge}
          aria-label="Dismiss privacy notice"
          className="text-[#52525B] transition-colors hover:text-[#09090B]"
        >
          <X className="h-3.5 w-3.5" strokeWidth={1.5} />
        </button>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[#52525B]">
        This site uses zero tracking or third-party cookies. Only technically necessary local
        storage is used to remember your dismissal of this notice.
      </p>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={onAcknowledge}
          className="border border-[#09090B] bg-[#09090B] px-3 py-1.5 font-mono text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#27272A]"
        >
          Acknowledge
        </button>
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="border border-[#E4E4E7] bg-[#FFFFFF] px-3 py-1.5 font-mono text-xs text-[#52525B] transition-colors hover:border-[#09090B] hover:text-[#09090B]"
        >
          Privacy Policy
        </button>
      </div>
    </aside>
  );
}
