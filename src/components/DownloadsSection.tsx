import { useState, type MouseEvent } from 'react';
import { Check, ChevronDown, Copy, Download, FolderCode, Shield, Terminal } from 'lucide-react';
import {
  RELEASE_CATEGORIES,
  SOFTWARE_RELEASES,
  type ReleaseCategory,
  type SoftwareRelease,
} from '../data/releases';

type FilterTab = 'All' | ReleaseCategory;

interface ReleaseCardProps {
  release: SoftwareRelease;
}

function copyTextToClipboard(text: string): boolean {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {
      // Fallback handled below only when synchronous fallback is needed
    });
    return true;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function ReleaseCard({ release }: ReleaseCardProps) {
  const [notesOpen, setNotesOpen] = useState(Boolean(release.featured));
  const [placeholderNotice, setPlaceholderNotice] = useState(false);
  const [copiedSha, setCopiedSha] = useState(false);

  const isPlaceholderUrl = release.downloadUrl === '#download-placeholder';

  const handleDownloadClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isPlaceholderUrl) {
      event.preventDefault();
      setPlaceholderNotice((prev) => !prev);
    }
  };

  const handleCopySha = () => {
    if (copyTextToClipboard(release.sha256)) {
      setCopiedSha(true);
      window.setTimeout(() => setCopiedSha(false), 1800);
    }
  };

  return (
    <article
      className={`card-interactive flex flex-col justify-between border border-[#E4E4E7] bg-[#FFFFFF] p-6 ${
        release.featured ? 'md:col-span-2' : ''
      }`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-8 w-8 items-center justify-center border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B]">
              {release.category === 'Security & System' ? (
                <Shield className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Terminal className="h-4 w-4" strokeWidth={1.5} />
              )}
            </span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-base font-semibold tracking-tight text-[#09090B]">
                  {release.name}
                </h3>
                {release.statusLabel && (
                  <span
                    className={`border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                      release.featured
                        ? 'border-[#09090B] bg-[#09090B] text-[#FFFFFF]'
                        : 'border-[#E4E4E7] bg-[#F4F4F5] text-[#52525B]'
                    }`}
                  >
                    {release.statusLabel}
                  </span>
                )}
              </div>
              <p className="font-mono text-xs text-[#52525B]">{release.tagline}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
            <span className="border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 font-medium text-[#09090B]">
              {release.version}
            </span>
            <span className="border border-[#E4E4E7] bg-[#FAFAFA] px-2 py-0.5 text-[#52525B]">
              {release.architecture}
            </span>
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#52525B]">
          {release.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {release.tags.map((tag) => (
            <span
              key={tag}
              className="border border-[#E4E4E7] bg-[#FAFAFA] px-2.5 py-0.5 font-mono text-[11px] text-[#52525B]"
            >
              {tag}
            </span>
          ))}
          <span className="border border-[#E4E4E7] bg-[#FFFFFF] px-2.5 py-0.5 font-mono text-[11px] text-[#52525B]">
            {release.osTag}
          </span>
        </div>
      </div>

      <div className="mt-6 border-t border-[#E4E4E7] pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => setNotesOpen((prev) => !prev)}
              aria-expanded={notesOpen}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[#09090B] transition-opacity hover:opacity-70"
            >
              <span>Release notes</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  notesOpen ? 'rotate-180' : ''
                }`}
                strokeWidth={1.5}
              />
            </button>

            <span className="font-mono text-xs text-[#52525B]">
              Size: <span className="text-[#09090B]">{release.fileSize}</span>
            </span>
          </div>

          <a
            href={release.downloadUrl}
            onClick={handleDownloadClick}
            className="inline-flex items-center gap-2 border border-[#09090B] bg-[#09090B] px-4 py-2 font-mono text-xs font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#27272A]"
          >
            <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Download ({release.installerType})</span>
          </a>
        </div>

        {placeholderNotice && (
          <div
            role="status"
            className="mt-3 border border-[#E4E4E7] bg-[#FAFAFA] px-3 py-2 font-mono text-[11px] text-[#52525B]"
          >
            Binary placeholder (`#download-placeholder`). Set the real URL in{' '}
            <code className="text-[#09090B]">src/data/releases.ts</code> when this{' '}
            {release.installerType} build is ready to upload.
          </div>
        )}

        <div className="accordion-grid" data-open={notesOpen}>
          <div className="accordion-inner">
            <div className="mt-4 border border-[#E4E4E7] bg-[#FAFAFA] p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#52525B]">
                <span>NOTES · {release.version}</span>
                <span>{release.releaseDate}</span>
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-[#52525B]">
                {release.releaseNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#09090B]" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E4E4E7] pt-2.5 font-mono text-[11px] text-[#52525B]">
                <div className="min-w-0 flex-1">
                  SHA-256: <span className="break-all text-[#09090B]">{release.sha256}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopySha}
                  className="inline-flex shrink-0 items-center gap-1 border border-[#E4E4E7] bg-[#FFFFFF] px-2 py-1 font-mono text-[11px] text-[#09090B] transition-colors hover:border-[#09090B]"
                >
                  {copiedSha ? (
                    <>
                      <Check className="h-3 w-3" strokeWidth={1.5} />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" strokeWidth={1.5} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function DownloadsSection() {
  const [activeCategory, setActiveCategory] = useState<FilterTab>('All');

  const filteredReleases =
    activeCategory === 'All'
      ? SOFTWARE_RELEASES
      : SOFTWARE_RELEASES.filter((item) => item.category === activeCategory);

  const countForCategory = (category: FilterTab) =>
    category === 'All'
      ? SOFTWARE_RELEASES.length
      : SOFTWARE_RELEASES.filter((item) => item.category === category).length;

  return (
    <section id="downloads" className="border-b border-[#E4E4E7] bg-[#FAFAFA]">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#52525B]">
              02 / Downloads
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#09090B]">
              Windows Tools
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[#52525B]">
              Early personal builds for Windows 10/11 (x64). Direct downloads with no account
              required.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter software releases by category"
            className="inline-flex flex-wrap border border-[#E4E4E7] bg-[#FFFFFF] p-1"
          >
            {RELEASE_CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 font-mono text-xs transition-colors duration-150 ${
                    selected
                      ? 'bg-[#09090B] font-medium text-[#FFFFFF]'
                      : 'text-[#52525B] hover:text-[#09090B]'
                  }`}
                >
                  {category} ({countForCategory(category)})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredReleases.map((release) => (
            <ReleaseCard key={release.id} release={release} />
          ))}
        </div>

        <div className="mt-6 flex items-center gap-2.5 border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-3 font-mono text-xs text-[#52525B]">
          <FolderCode className="h-4 w-4 shrink-0 text-[#09090B]" strokeWidth={1.5} />
          <span>
            Easy to update: add new binaries, versions, and SHA-256 checksums in{' '}
            <code className="text-[#09090B]">src/data/releases.ts</code>.
          </span>
        </div>
      </div>
    </section>
  );
}
