\---

name: google-minimal-web

description: Enforces a minimal, understated Google web aesthetic (clean white/dark neutrals, Google Blue accents, crisp sans-serif typography, hairline borders, zero AI-generated fluff) for plain HTML/CSS websites.

\---



\# Google Minimal Web Style



Use this design language for every web page, component, and stylesheet built in this repository.



\## Color System (CSS Custom Properties)



Define and use these exact tokens via `:root` and `@media (prefers-color-scheme: dark)`. Never hardcode random hex colors in components.



\### Light Mode (Default)

\- `--bg`: `#ffffff` (page background)

\- `--surface`: `#f8f9fa` (subtle section/footer tint)

\- `--text`: `#202124` (primary text)

\- `--text-secondary`: `#5f6368` (muted metadata, labels, subtitles)

\- `--border`: `#dadce0` (1px hairline dividers)

\- `--accent`: `#1a73e8` (Google Blue links)

\- `--accent-hover`: `#174ea6` (link hover state)



\### Dark Mode

\- `--bg`: `#202124`

\- `--surface`: `#28292c`

\- `--text`: `#e8eaed`

\- `--text-secondary`: `#9aa0a6`

\- `--border`: `#3c4043`

\- `--accent`: `#8ab4f8`

\- `--accent-hover`: `#aecbfa`



\## Typography \& Spacing

\- \*\*Font stack:\*\* `"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif` (no decorative or serif pairings unless explicitly requested).

\- \*\*Body:\*\* `15px`–`16px`, `line-height: 1.6`, `-webkit-font-smoothing: antialiased`.

\- \*\*Headings:\*\* Clean, modest scale with tight tracking (`-0.01em` to `-0.02em`), regular/medium weight (`400`–`500`)—never heavy bold display type.

\- \*\*Section labels:\*\* Optional small uppercase labels (`13px`–`14px`, `letter-spacing: 0.06em`, `var(--text-secondary)`).

\- \*\*Layout:\*\* Single centered reading column (`max-width: 680px` to `760px`), generous vertical whitespace, responsive padding (`24px` desktop, `16px` mobile).



\## Structural Rules

\- \*\*Hairline separation:\*\* Separate header, footer, intro, and list rows with `1px solid var(--border)`—avoid drop shadows, rounded cards, and nested boxes.

\- \*\*Header:\*\* Simple sticky top bar with plain text title on the left and 3–4 short links on the right.

\- \*\*Links:\*\* Uncluttered blue text (`var(--accent)`), underline on hover only.

\- \*\*Zero frameworks:\*\* Prefer plain semantic HTML and CSS with no build steps or external UI libraries.



\## Anti-AI-Slop Rules

\- NO gradients, glassmorphism, neon glows, or floating blobs.

\- NO flashy hover animations, fade-in scroll effects, or emoji icons.

\- NO marketing buzzwords, hero banners, "Let's connect!" CTAs, or inflated bios.

\- Keep copy short, factual, and human.

