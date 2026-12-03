import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_CONFIG } from '../data/legalConfig';

export type LegalView = 'imprint' | 'privacy';

interface LegalModalProps {
  activeView: LegalView | null;
  onSelectView: (view: LegalView) => void;
  onClose: () => void;
}

function PlaceholderToken({ value }: { value: string }) {
  return (
    <span className="border border-[#E4E4E7] bg-[#F4F4F5] px-1.5 py-0.5 font-mono text-xs text-[#09090B]">
      {value}
    </span>
  );
}

export function LegalModal({ activeView, onSelectView, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeView) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeView, onClose]);

  if (!activeView) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/40 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-dialog-title"
      onClick={onClose}
    >
      <div
        className="animate-modal flex max-h-[90vh] w-full max-w-3xl flex-col border border-[#E4E4E7] bg-[#FFFFFF] shadow-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E4E7] bg-[#FAFAFA] px-5 py-3.5">
          <div className="flex items-center gap-2" role="tablist" aria-label="Legal documents">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'imprint'}
              onClick={() => onSelectView('imprint')}
              className={`border px-3 py-1 font-mono text-xs transition-colors ${
                activeView === 'imprint'
                  ? 'border-[#09090B] bg-[#09090B] font-medium text-[#FFFFFF]'
                  : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:text-[#09090B]'
              }`}
            >
              Imprint (§ 5 DDG)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'privacy'}
              onClick={() => onSelectView('privacy')}
              className={`border px-3 py-1 font-mono text-xs transition-colors ${
                activeView === 'privacy'
                  ? 'border-[#09090B] bg-[#09090B] font-medium text-[#FFFFFF]'
                  : 'border-[#E4E4E7] bg-[#FFFFFF] text-[#52525B] hover:text-[#09090B]'
              }`}
            >
              Privacy Policy (GDPR)
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close legal notice"
            className="inline-flex h-8 w-8 items-center justify-center border border-[#E4E4E7] bg-[#FFFFFF] text-[#09090B] transition-colors hover:border-[#09090B]"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#52525B]">
          {activeView === 'imprint' ? (
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#52525B]">
                  Legal Disclosure · {LEGAL_CONFIG.domain}
                </p>
                <h2
                  id="legal-dialog-title"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-[#09090B]"
                >
                  Imprint
                </h2>
                <p className="mt-1 font-mono text-xs text-[#52525B]">
                  Information pursuant to § 5 DDG (Digitale-Dienste-Gesetz)
                </p>
              </div>

              <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#09090B]">
                  Service Provider &amp; Address
                </h3>
                <div className="mt-3 space-y-2">
                  <div>
                    <PlaceholderToken value={LEGAL_CONFIG.ownerName} />
                  </div>
                  <div>
                    <PlaceholderToken value={LEGAL_CONFIG.streetAddress} />
                  </div>
                  <div>
                    <PlaceholderToken value={LEGAL_CONFIG.cityCountry} />
                  </div>
                </div>
              </div>

              <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#09090B]">
                  Contact
                </h3>
                <div className="mt-3 space-y-2">
                  <div>
                    Email: <PlaceholderToken value={LEGAL_CONFIG.email} />
                  </div>
                  <div>
                    Phone (optional): <PlaceholderToken value={LEGAL_CONFIG.phone} />
                  </div>
                </div>
              </div>

              <div className="border border-[#E4E4E7] bg-[#FAFAFA] p-4">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#09090B]">
                  Editorial Responsibility
                </h3>
                <p className="mt-2">
                  Responsible for content pursuant to § 18 Abs. 2 MStV:{' '}
                  <PlaceholderToken value={LEGAL_CONFIG.mstvResponsible} />
                </p>
              </div>

              <div className="space-y-3 border-t border-[#E4E4E7] pt-4 text-xs leading-relaxed">
                <div>
                  <h4 className="font-semibold text-[#09090B]">Liability for Content</h4>
                  <p className="mt-1">
                    As a service provider, I am responsible for my own content on these pages under
                    general German statutory law pursuant to § 7 (1) DDG. However, I am not obliged
                    to monitor transmitted or stored third-party information or investigate
                    circumstances indicating illegal activity.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-[#09090B]">Liability for External Links</h4>
                  <p className="mt-1">
                    This website contains links to external third-party platforms (such as LinkedIn,
                    YouTube, Discord, and Instagram) over whose content I have no control. The
                    respective provider or operator is always responsible for the content of linked
                    pages.
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#52525B]">
                  GDPR / DSGVO &amp; TDDDG Notice · {LEGAL_CONFIG.domain}
                </p>
                <h2
                  id="legal-dialog-title"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-[#09090B]"
                >
                  Privacy Policy
                </h2>
                <p className="mt-1 font-mono text-xs text-[#52525B]">
                  Transparent data processing disclosure for EU/German visitors
                </p>
              </div>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">1. Data Controller</h3>
                <p>
                  The controller responsible for data processing on this website within the meaning
                  of the General Data Protection Regulation (GDPR / DSGVO) is:
                </p>
                <div className="space-y-1.5 border border-[#E4E4E7] bg-[#FAFAFA] p-4">
                  <div>
                    <PlaceholderToken value={LEGAL_CONFIG.ownerName} />
                  </div>
                  <div>
                    <PlaceholderToken value={LEGAL_CONFIG.streetAddress} />
                  </div>
                  <div>
                    <PlaceholderToken value={LEGAL_CONFIG.cityCountry} />
                  </div>
                  <div>
                    Email: <PlaceholderToken value={LEGAL_CONFIG.email} />
                  </div>
                </div>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">
                  2. Zero Tracking, Zero Analytics &amp; Self-Hosted Fonts
                </h3>
                <p>
                  This website is built on data minimization principles. It uses{' '}
                  <strong className="font-medium text-[#09090B]">
                    no tracking pixels, no behavioral analytics, no advertising networks, and builds
                    no personal user profiles
                  </strong>
                  . All typefaces (Inter and JetBrains Mono) are self-hosted directly from this
                  server—no external requests are sent to Google Fonts or third-party CDNs, ensuring
                  visitor IP addresses are not leaked to external font providers.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">
                  3. Technically Necessary Server Log Files (Art. 6 (1) (f) GDPR)
                </h3>
                <p>
                  When you access this website, the hosting provider{' '}
                  <PlaceholderToken value={LEGAL_CONFIG.hostingProvider} /> automatically records
                  standard server access logs transmitted by your browser:
                </p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>IP address of the requesting device</li>
                  <li>Date and time of access</li>
                  <li>Requested URL / file path and HTTP status code</li>
                  <li>Browser type, operating system, and referrer header (if transmitted)</li>
                </ul>
                <p>
                  Processing is based on our legitimate interest pursuant to{' '}
                  <strong className="font-medium text-[#09090B]">Art. 6 (1) (f) GDPR</strong>{' '}
                  strictly to ensure technical delivery, stability, and defense against abuse or
                  attacks. Server log files are automatically deleted after{' '}
                  <PlaceholderToken value={LEGAL_CONFIG.logRetentionDays} /> days unless longer
                  retention is required for incident investigation.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">
                  4. Software Downloads (Windows Binaries)
                </h3>
                <p>
                  Downloading Windows software packages from the Release Repository requires no
                  registration, login, or submission of personal details. No personal data is
                  collected beyond the standard server delivery logs described in Section 3.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">
                  5. Local Storage &amp; Cookie Notice (§ 25 (2) No. 2 TDDDG)
                </h3>
                <p>
                  This website sets zero tracking, marketing, or third-party cookies. Only a single
                  technically necessary entry (<code className="text-[#09090B]">localStorage</code>)
                  is stored locally in your browser when you dismiss the privacy notice banner,
                  solely to remember your preference across visits pursuant to{' '}
                  <strong className="font-medium text-[#09090B]">§ 25 (2) No. 2 TDDDG</strong>.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">
                  6. External Social Media Links
                </h3>
                <p>
                  Links to LinkedIn, YouTube, Discord, and Instagram are implemented exclusively as
                  standard external hyperlinks. No third-party scripts, embeds, or social plugins
                  are loaded on this page, so no data is transmitted to those platforms unless you
                  actively click a link and leave {LEGAL_CONFIG.domain}.
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="text-sm font-semibold text-[#09090B]">
                  7. Your Rights Under GDPR (Data Subject Rights)
                </h3>
                <p>
                  Under the GDPR, you have the right to request access to personal data processed
                  about you (Art. 15), rectification of inaccurate data (Art. 16), erasure (Art.
                  17), restriction of processing (Art. 18), data portability where applicable (Art.
                  20), and the right to object to processing based on legitimate interests (Art. 21).
                  You also have the right to lodge a complaint with a competent data protection
                  supervisory authority (Art. 77 GDPR).
                </p>
              </section>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E4E4E7] bg-[#FAFAFA] px-5 py-3">
          <span className="font-mono text-[11px] text-[#52525B]">
            Editable placeholders configured in src/data/legalConfig.ts
          </span>
          <button
            type="button"
            onClick={onClose}
            className="border border-[#09090B] bg-[#09090B] px-3.5 py-1.5 font-mono text-xs font-medium text-[#FFFFFF] transition-colors hover:bg-[#27272A]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
