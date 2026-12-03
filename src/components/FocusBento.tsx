import { AppWindow, Cpu, Server } from 'lucide-react';

interface WorkingOnItem {
  index: string;
  title: string;
  description: string;
  icon: typeof AppWindow;
  rows: Array<{ key: string; value: string }>;
}

const WORKING_ON_ITEMS: WorkingOnItem[] = [
  {
    index: '01',
    title: 'Windows Desktop Tools',
    description:
      'Learning by building lightweight, practical utilities for Windows—starting with a custom interface wrapper on top of Windows Defender.',
    icon: AppWindow,
    rows: [
      { key: 'TARGET', value: 'Windows 10/11 (x64)' },
      { key: 'FOCUS', value: 'Small desktop utilities' },
      { key: 'STAGE', value: 'Early builds (v0.x)' },
    ],
  },
  {
    index: '02',
    title: 'Local AI & Agent Workflows',
    description:
      'Testing local AI models on my own hardware and writing custom skills for Claude and Antigravity to speed up everyday coding.',
    icon: Cpu,
    rows: [
      { key: 'MODELS', value: 'Local LLMs on own PC' },
      { key: 'SKILLS', value: 'Claude & Antigravity' },
      { key: 'GOAL', value: 'Faster daily coding' },
    ],
  },
  {
    index: '03',
    title: 'Hands-On Server Setup',
    description:
      "Practical experience configuring firewall rules, permissions, and basic hardening for a friend's public virtual game server.",
    icon: Server,
    rows: [
      { key: 'HOST', value: "Friend's virtual server" },
      { key: 'SETUP', value: 'Firewall & SSH access' },
      { key: 'WORKLOAD', value: 'Multiplayer game servers' },
    ],
  },
];

export function FocusBento() {
  return (
    <section id="about" className="border-b border-[#E4E4E7] bg-[#FFFFFF]">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-[#52525B]">
              01 / About
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#09090B]">
              What I&apos;m Working On
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#52525B]">
            Learning by building small tools, testing local models, and sharing progress in the
            open.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {WORKING_ON_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="card-interactive flex flex-col justify-between border border-[#E4E4E7] bg-[#FFFFFF] p-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center border border-[#E4E4E7] bg-[#F4F4F5] text-[#09090B]">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <span className="font-mono text-xs text-[#52525B]">/{item.index}</span>
                  </div>

                  <h3 className="mt-5 text-base font-semibold tracking-tight text-[#09090B]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#52525B]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border border-[#E4E4E7] bg-[#FAFAFA] p-3">
                  <dl className="space-y-1.5">
                    {item.rows.map((row) => (
                      <div
                        key={row.key}
                        className="flex items-center justify-between gap-2 font-mono text-[11px]"
                      >
                        <dt className="text-[#52525B]">{row.key}</dt>
                        <dd className="text-right font-medium text-[#09090B]">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
