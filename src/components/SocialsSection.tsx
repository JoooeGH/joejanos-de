import { ArrowUpRight } from 'lucide-react';
import { SOCIAL_LINKS, type SocialPlatform } from '../data/siteConfig';

function PlatformIcon({ platform }: { platform: SocialPlatform }) {
  const props = {
    className: 'h-4 w-4 text-[#09090B]',
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  switch (platform) {
    case 'linkedin':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M8 11v5" />
          <path d="M8 8v.01" />
          <path d="M12 16v-5" />
          <path d="M16 16v-3a2 2 0 0 0-4 0" />
        </svg>
      );
    case 'youtube':
      return (
        <svg {...props}>
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <polygon points="10 9 16 12 10 15 10 9" />
        </svg>
      );
    case 'discord':
      return (
        <svg {...props}>
          <path d="M8.5 7.5A12 12 0 0 1 15.5 7.5" />
          <path d="M6.5 6.5C4.8 9.2 4 12.2 4 15.5c1.6 1.2 3.3 1.8 5 2l1-1.5" />
          <path d="M17.5 6.5c1.7 2.7 2.5 5.7 2.5 9-1.6 1.2-3.3 1.8-5 2l-1-1.5" />
          <path d="M9 15.5c2 .6 4 .6 6 0" />
          <circle cx="9.5" cy="12" r="1" />
          <circle cx="14.5" cy="12" r="1" />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
        </svg>
      );
  }
}

export function SocialsSection() {
  return (
    <section id="connect" className="bg-[#FAFAFA]">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#52525B]">
              03 / Connect
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#09090B]">
              Socials &amp; Channels
            </h2>
          </div>
          <p className="font-mono text-xs text-[#52525B]">
            Follow my progress or reach out — plain outbound links only
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-interactive group flex flex-col justify-between border border-[#E4E4E7] bg-[#FFFFFF] p-4"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-8 w-8 items-center justify-center border border-[#E4E4E7] bg-[#F4F4F5]">
                  <PlatformIcon platform={item.id} />
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#52525B] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#09090B]"
                  strokeWidth={1.5}
                />
              </div>

              <div className="mt-5">
                <div className="text-sm font-semibold text-[#09090B]">{item.label}</div>
                <div className="mt-0.5 truncate font-mono text-xs text-[#52525B]">
                  {item.handle}
                </div>
                <div className="mt-2 text-xs text-[#52525B]">{item.subtitle}</div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
