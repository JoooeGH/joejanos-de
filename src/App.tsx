import { useState } from 'react';
import { ArrowRight, Check, Copy, Mail, Monitor, Moon, Sun } from 'lucide-react';
import { CONTACT_EMAIL, TIMELINE } from './data/content';
import { useTheme, type ThemePreference } from './hooks/useTheme';
import { ResilientImage } from './components/ResilientImage';
import { DetailModal } from './components/DetailModal';

export default function App() {
  const { preference, setPreference } = useTheme();
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [copiedSource, setCopiedSource] = useState<'none' | 'section' | 'modal'>('none');

  const handleCopyEmail = async (source: 'section' | 'modal') => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = CONTACT_EMAIL;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedSource(source);
    window.setTimeout(() => {
      setCopiedSource((current) => (current === source ? 'none' : current));
    }, 2000);
  };

  const themeOptions: { value: ThemePreference; label: string; icon: typeof Monitor }[] = [
    { value: 'system', label: 'System', icon: Monitor },
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
  ];

  return (
    <div id="top" className="min-h-screen bg-white dark:bg-[#202124] text-[#202124] dark:text-[#e8eaed] transition-colors duration-200">
      {/* Strictly 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 h-16 bg-white/90 dark:bg-[#202124]/90 backdrop-blur-md border-b border-[#e8eaed] dark:border-[#3c4043]">
        <div className="max-w-[1160px] mx-auto h-full px-6 sm:px-8 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#202124] dark:text-[#e8eaed] whitespace-nowrap shrink-0"
          >
            Joe
          </a>

          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-8 text-sm font-medium text-[#5f6368] dark:text-[#9aa0a6]">
            <a
              href="#about"
              className="hover:text-[#202124] dark:hover:text-[#e8eaed] hover:underline underline-offset-8 decoration-[#1a73e8] dark:decoration-[#8ab4f8] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#background"
              className="hover:text-[#202124] dark:hover:text-[#e8eaed] hover:underline underline-offset-8 decoration-[#1a73e8] dark:decoration-[#8ab4f8] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Background
            </a>
            <a
              href="#contact"
              className="hover:text-[#202124] dark:hover:text-[#e8eaed] hover:underline underline-offset-8 decoration-[#1a73e8] dark:decoration-[#8ab4f8] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setEmailModalOpen(true)}
            className="inline-flex items-center justify-center h-10 px-5 rounded-full text-sm font-medium bg-[#1a73e8] hover:bg-[#1557b0] text-white dark:bg-[#8ab4f8] dark:hover:bg-[#aecbfa] dark:text-[#202124] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Email
          </button>
        </div>
      </header>

      <main className="max-w-[1160px] mx-auto px-6 sm:px-8">
        {/* Section 1: Editorial Hero + Full-Width Facts Row */}
        <section id="about" className="pt-14 sm:pt-20 lg:pt-24 pb-14 sm:pb-20">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#5f6368] dark:text-[#9aa0a6]">
              PhD in Mathematics <span aria-hidden="true" className="mx-1.5">·</span> Incoming at DeepMind, Feb 2027
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.35rem,4.5vw,3.6rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#202124] dark:text-[#e8eaed] text-balance">
              Hi, I’m Joe. Bridging pure mathematics and machine intelligence.
            </h1>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.68] text-[#5f6368] dark:text-[#9aa0a6] max-w-[62ch]">
              I hold a PhD in Mathematics. Previously, I worked on applied mathematical roles across
              machine learning compute and quantitative finance at AMD, Morgan Stanley, and
              Deutsche Bank.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 h-11 px-6 rounded-full text-sm font-medium bg-[#1a73e8] hover:bg-[#1557b0] text-white dark:bg-[#8ab4f8] dark:hover:bg-[#aecbfa] dark:text-[#202124] transition-colors whitespace-nowrap shrink-0"
              >
                Get in touch
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#background"
                className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full text-sm font-medium text-[#1a73e8] dark:text-[#8ab4f8] hover:bg-[#e8f0fe] dark:hover:bg-[#8ab4f8]/12 transition-colors whitespace-nowrap shrink-0"
              >
                View background
              </a>
            </div>
          </div>

          {/* Prominent Top Privacy Note */}
          <div className="mt-12 rounded-2xl bg-[#f8f9fa] dark:bg-[#292a2d] border border-[#dadce0] dark:border-[#3c4043] px-6 py-5 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
            <h2 className="font-display text-sm font-semibold text-[#202124] dark:text-[#e8eaed] whitespace-nowrap shrink-0">
              Privacy Note
            </h2>
            <p className="text-sm leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]">
              To keep my presence private across platforms, I intentionally do not share LinkedIn,
              GitHub, or other external social profiles here. Email is the best and only way to get
              in touch.
            </p>
          </div>
        </section>

        {/* Section 2: Background & Experience with Official Company Logos */}
        <section
          id="background"
          className="py-16 sm:py-20 border-t border-[#e8eaed] dark:border-[#3c4043]"
        >
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#202124] dark:text-[#e8eaed]">
              Background
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]">
              Trained as a mathematician, with industry roles across ML compute and quantitative
              finance leading into research engineering at Google DeepMind.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#e8eaed] dark:divide-[#3c4043] border-t border-[#e8eaed] dark:border-[#3c4043]">
            {TIMELINE.map((item) => (
              <article
                key={item.id}
                className="py-8 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-start"
              >
                <div className="md:col-span-3 flex items-baseline md:block justify-between gap-4">
                  <p className="font-mono text-xs sm:text-[13px] text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                    {item.period}
                  </p>
                  <p className="md:mt-1.5 text-xs font-medium text-[#1a73e8] dark:text-[#8ab4f8]">
                    {item.note}
                  </p>
                </div>

                <div className="md:col-span-3 flex items-center">
                  {item.logo ? (
                    <div
                      className={`w-40 h-14 rounded-xl flex items-center justify-center overflow-hidden shrink-0 ${item.logo.surfaceClass}`}
                    >
                      <ResilientImage
                        src={item.logo.src}
                        alt={item.logo.alt}
                        fallbackTitle={item.organization}
                        className={item.logo.imgClass}
                      />
                    </div>
                  ) : (
                    <span className="text-xs font-medium text-[#5f6368] dark:text-[#9aa0a6]">
                      Education
                    </span>
                  )}
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-[#202124] dark:text-[#e8eaed]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5f6368] dark:text-[#9aa0a6]">
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 3: Direct Email Contact (Email Only — No External Social Links) */}
        <section id="contact" className="py-16 sm:py-20">
          <div className="rounded-3xl bg-[#f8f9fa] dark:bg-[#292a2d] border border-[#dadce0] dark:border-[#3c4043] p-8 sm:p-12">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-[#5f6368] dark:text-[#9aa0a6]">
                Direct Correspondence
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#202124] dark:text-[#e8eaed]">
                Get in touch by email
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]">
                Whether you want to discuss mathematics, quantitative modeling, ML performance, or
                research engineering, feel free to write directly.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full text-sm font-medium bg-[#1a73e8] hover:bg-[#1557b0] text-white dark:bg-[#8ab4f8] dark:hover:bg-[#aecbfa] dark:text-[#202124] transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-4 h-4" />
                  {CONTACT_EMAIL}
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyEmail('section')}
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full text-sm font-medium text-[#202124] dark:text-[#e8eaed] bg-white dark:bg-[#303134] border border-[#dadce0] dark:border-[#3c4043] hover:bg-[#f1f3f4] dark:hover:bg-[#3c4043]/60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copiedSource === 'section' ? (
                    <>
                      <Check className="w-4 h-4 text-[#188038] dark:text-[#81c995]" />
                      Copied address
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-[#5f6368] dark:text-[#9aa0a6]" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer with Automatic System Theme Control */}
      <footer className="border-t border-[#e8eaed] dark:border-[#3c4043]">
        <div className="max-w-[1160px] mx-auto px-6 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-sm text-[#5f6368] dark:text-[#9aa0a6]">
            © 2026 Joe <span aria-hidden="true" className="mx-1.5">·</span> Mathematics &amp; Research Engineering
          </p>

          <div
            role="radiogroup"
            aria-label="Color theme preference"
            className="inline-flex items-center p-1 rounded-full bg-[#f1f3f4] dark:bg-[#292a2d] border border-[#dadce0] dark:border-[#3c4043]"
          >
            {themeOptions.map(({ value, label, icon: Icon }) => {
              const active = preference === value;
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setPreference(value)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white dark:bg-[#303134] text-[#202124] dark:text-[#e8eaed] shadow-xs'
                      : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#e8eaed]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      {/* Quick Email Dialog */}
      <DetailModal
        open={emailModalOpen}
        onClose={() => setEmailModalOpen(false)}
        kicker="Direct Contact"
        title="Write to Joe"
      >
        <p className="text-sm sm:text-[15px] leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]">
          I keep things simple and respond directly by email. Use the address below to start a
          conversation about mathematics or research engineering.
        </p>

        <div className="mt-6 rounded-2xl bg-[#f8f9fa] dark:bg-[#202124] border border-[#dadce0] dark:border-[#3c4043] px-5 py-4 flex items-center justify-between gap-4">
          <span className="font-mono text-sm sm:text-base text-[#202124] dark:text-[#e8eaed] truncate">
            {CONTACT_EMAIL}
          </span>
          <button
            type="button"
            onClick={() => handleCopyEmail('modal')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium text-[#1a73e8] dark:text-[#8ab4f8] hover:bg-[#e8f0fe] dark:hover:bg-[#8ab4f8]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedSource === 'modal' ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => setEmailModalOpen(false)}
            className="h-10 px-5 rounded-full text-sm font-medium text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#3c4043]/60 transition-colors cursor-pointer"
          >
            Close
          </button>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-2 h-10 px-5 rounded-full text-sm font-medium bg-[#1a73e8] hover:bg-[#1557b0] text-white dark:bg-[#8ab4f8] dark:hover:bg-[#aecbfa] dark:text-[#202124] transition-colors whitespace-nowrap shrink-0"
          >
            <Mail className="w-4 h-4" />
            Open mail app
          </a>
        </div>
      </DetailModal>
    </div>
  );
}
