export type SocialPlatform = 'linkedin' | 'youtube' | 'discord' | 'instagram';

export interface SocialLink {
  id: SocialPlatform;
  label: string;
  handle: string;
  subtitle: string;
  /** Replace with your live profile or invite URL before deployment */
  href: string;
}

export const SITE_DOMAIN = 'joejanos.de';
export const AVAILABILITY_STATUS = 'Building & shipping';

/**
 * Direct outbound hyperlinks only — no embedded third-party widgets or iframes
 * are loaded on this page, ensuring zero tracking requests on page load.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/[handle]',
    subtitle: 'Profile & connect',
    href: 'https://www.linkedin.com/in/your-handle',
  },
  {
    id: 'youtube',
    label: 'YouTube',
    handle: 'youtube.com/@[handle]',
    subtitle: 'Build demos & progress',
    href: 'https://www.youtube.com/@your-handle',
  },
  {
    id: 'discord',
    label: 'Discord',
    handle: 'discord.gg/[invite]',
    subtitle: 'Chat & reach out',
    href: 'https://discord.gg/your-invite',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: 'instagram.com/[handle]',
    subtitle: 'Updates & snapshots',
    href: 'https://www.instagram.com/your-handle',
  },
];
