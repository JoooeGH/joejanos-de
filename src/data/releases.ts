export type ReleaseCategory = 'Security & System' | 'Developer Utilities';

export interface SoftwareRelease {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: ReleaseCategory;
  featured?: boolean;
  /** Marks upcoming placeholder slots ready to be filled once new builds ship */
  isPlaceholder?: boolean;
  statusLabel?: string;
  version: string;
  osTag: string;
  architecture: string;
  tags: string[];
  fileSize: string;
  installerType: string;
  /**
   * Drop in your real .exe / .msi release URL (e.g. '/releases/defender-ui-v0.1.0-x64.exe'
   * or a signed release link). Leave as '#download-placeholder' until the build is uploaded.
   */
  downloadUrl: string;
  sha256: string;
  releaseDate: string;
  releaseNotes: string[];
}

export const RELEASE_CATEGORIES: Array<'All' | ReleaseCategory> = [
  'All',
  'Security & System',
  'Developer Utilities',
];

/**
 * Software Downloads List
 * ---------------------------------------------------------------------------
 * To publish a new build or update an existing entry:
 * 1. Replace `downloadUrl` ('#download-placeholder') with the real .exe / .msi URL.
 * 2. Update `fileSize`, `sha256`, `version`, and `releaseDate`.
 * 3. Update `releaseNotes` with your changelog entries.
 */
export const SOFTWARE_RELEASES: SoftwareRelease[] = [
  {
    id: 'custom-windows-defender-ui',
    name: 'Custom Windows Defender UI',
    tagline: 'Personal build · Interface wrapper for native Windows Defender',
    description:
      'A clean custom desktop interface built on top of the native Windows Defender engine—built as a personal project to make standard Defender settings quicker to access without replacing the underlying Windows security engine.',
    category: 'Security & System',
    featured: true,
    isPlaceholder: false,
    statusLabel: 'Early Build',
    version: 'v0.1.0',
    osTag: 'Windows 10/11 · x64',
    architecture: 'WIN64',
    tags: ['Windows 10/11', 'Native Defender', 'v0.1.0'],
    fileSize: 'TBD · .exe',
    installerType: '.exe',
    // Replace with your real .exe / .msi release URL
    downloadUrl: '#download-placeholder',
    sha256: '[SHA-256 CHECKSUM PLACEHOLDER]',
    releaseDate: 'Early Build',
    releaseNotes: [
      'Initial early personal build wrapping common Windows Defender actions in a cleaner desktop window.',
      'Quick access to protection status, Quick and Full scans, and file/folder exclusions.',
      'Talks directly to the built-in Windows Defender engine instead of replacing it.',
    ],
  },
  {
    id: 'upcoming-build-01',
    name: 'Upcoming Build 01',
    tagline: 'Placeholder slot · Windows developer utility',
    description:
      "Reserved slot for a small Windows utility I'm currently working on. I'll upload the installer and notes here once the first version is ready to share.",
    category: 'Developer Utilities',
    isPlaceholder: true,
    statusLabel: 'In Progress',
    version: 'v0.0.x',
    osTag: 'Windows 10/11 · x64',
    architecture: 'WIN64',
    tags: ['Windows 10/11', 'x64', 'In Progress'],
    fileSize: 'TBD · .exe',
    installerType: '.exe',
    // Replace with your real .exe / .msi release URL
    downloadUrl: '#download-placeholder',
    sha256: '[SHA-256 CHECKSUM PLACEHOLDER]',
    releaseDate: 'In Progress',
    releaseNotes: [
      'Placeholder slot ready for an upcoming Windows utility.',
      'Update the download URL, file size, SHA-256 checksum, and release notes in src/data/releases.ts.',
    ],
  },
  {
    id: 'upcoming-build-02',
    name: 'Upcoming Build 02',
    tagline: 'Placeholder slot · Local AI / workflow helper',
    description:
      'Reserved slot for a lightweight local AI or Claude/Antigravity helper tool. Ready to fill in with a real binary and changelog once it takes shape.',
    category: 'Developer Utilities',
    isPlaceholder: true,
    statusLabel: 'Upcoming Build',
    version: 'v0.0.x',
    osTag: 'Windows 10/11 · x64',
    architecture: 'WIN64',
    tags: ['Windows 10/11', 'x64', 'Upcoming Build'],
    fileSize: 'TBD · .exe',
    installerType: '.exe',
    // Replace with your real .exe / .msi release URL
    downloadUrl: '#download-placeholder',
    sha256: '[SHA-256 CHECKSUM PLACEHOLDER]',
    releaseDate: 'Upcoming Build',
    releaseNotes: [
      'Placeholder slot ready for a local AI or workflow helper build.',
      'Update the download URL, file size, SHA-256 checksum, and release notes in src/data/releases.ts.',
    ],
  },
];
