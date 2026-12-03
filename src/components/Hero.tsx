import { ArrowDownRight, ArrowUpRight, Terminal } from 'lucide-react';

export function Hero() {
  return (
    <section id="top" className="border-b border-[#E4E4E7] bg-[#FAFAFA]">
      <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="animate-enter mb-6 flex items-center gap-2 font-mono text-xs text-[#52525B]">
          <Terminal className="h-3.5 w-3.5 text-[#09090B]" strokeWidth={1.5} />
          <span>joejanos.de · Personal developer site</span>
        </div>

        <h1 className="animate-enter delay-1 max-w-3xl text-3xl font-semibold tracking-tight text-[#09090B] sm:text-5xl sm:leading-[1.1]">
          Aspiring Developer. Building Windows tools &amp; local AI workflows.
        </h1>

        <p className="animate-enter delay-2 mt-6 max-w-2xl text-base leading-relaxed text-[#52525B] sm:text-lg">
          I&apos;m early in building public software projects—focused on writing small, useful
          Windows utilities and experimenting with local AI models and custom skills for{' '}
          <span className="font-medium text-[#09090B]">Claude</span> and{' '}
          <span className="font-medium text-[#09090B]">Antigravity</span>. I&apos;ve also helped
          set up basic server security, firewall rules, and access permissions for a friend&apos;s
          public virtual server running game servers. This site is my personal hub to document what
          I&apos;m working on and publish my tools as they take shape.
        </p>

        <div className="animate-enter delay-3 mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#downloads"
            className="inline-flex items-center gap-2 border border-[#09090B] bg-[#09090B] px-5 py-2.5 text-sm font-medium text-[#FFFFFF] transition-colors duration-150 hover:bg-[#27272A]"
          >
            <span>Windows Downloads</span>
            <ArrowDownRight className="h-4 w-4" strokeWidth={1.5} />
          </a>

          <a
            href="#connect"
            className="inline-flex items-center gap-2 border border-[#E4E4E7] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#09090B] transition-colors duration-150 hover:border-[#09090B] hover:bg-[#F4F4F5]"
          >
            <span>Socials</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}
