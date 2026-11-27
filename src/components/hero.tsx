import { profile } from "@/content/profile";
import { Ball, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";

const links = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
];

export function Hero() {
  return (
    <section
      id="top"
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 pb-10 pt-24 sm:px-8 sm:pt-28"
    >
      <div data-hero-pitch className="pitch-bg absolute -inset-y-24 inset-x-0 -z-10" aria-hidden />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-bg to-transparent"
        aria-hidden
      />

      {/* Jersey-number accent: Class of 2028. SVG text keeps it out of LCP. */}
      <svg
        data-hero-numeral
        aria-hidden
        viewBox="0 0 100 80"
        className="pointer-events-none absolute -right-[6vw] top-[9vh] -z-10 w-[min(92vw,58rem)] select-none opacity-70 dark:opacity-55"
      >
        <text
          x="50"
          y="72"
          textAnchor="middle"
          className="font-display"
          fontSize="92"
          fontWeight="900"
          fill="none"
          stroke="var(--gold)"
          strokeWidth="0.22"
        >
          {profile.education.gradYear}
        </text>
      </svg>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-12">
        <div
          className="reveal-fade flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong px-3 py-1.5 text-ink">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {profile.lastName} · {profile.education.gradYear}
          </span>
          <span>Carleton CS · AI/ML</span>
          <span className="hidden sm:inline">{profile.location}</span>
        </div>

        <div data-hero-name className="origin-bottom-left will-change-transform">
          <h1
            id="hero-title"
            className="whitespace-nowrap font-display text-[clamp(4.75rem,26vw,19rem)] font-black uppercase leading-[0.8] tracking-[-0.02em]"
          >
            <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
              <span>{profile.firstName}</span>
            </span>
            <span className="reveal-line" style={{ "--i": 2 } as React.CSSProperties}>
              <span className="flex items-end gap-[0.06em]">
                {profile.lastName}
                <span
                  className="mb-[0.12em] inline-block size-[0.1em] shrink-0 rounded-full bg-gold"
                  aria-hidden
                />
              </span>
            </span>
          </h1>
        </div>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <p
            className="reveal-fade max-w-2xl text-xl leading-snug text-ink-soft sm:text-2xl"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            {profile.headline}
          </p>

          <ul
            className="reveal-fade flex flex-wrap items-center gap-2"
            style={{ "--i": 4 } as React.CSSProperties}
            aria-label="Links"
          >
            <li>
              <a
                href={profile.links.resume}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-bg transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:bg-ink-soft active:translate-y-0 active:scale-[0.98]"
              >
                <DownloadIcon />
                Download résumé
              </a>
            </li>
            {links.map(({ href, label, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-4 text-sm font-medium backdrop-blur-sm transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-gold-ink active:translate-y-0"
                >
                  <Icon />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#about"
          className="reveal-fade group flex w-fit items-center gap-4 font-mono text-xs uppercase tracking-[0.22em] text-muted transition-colors hover:text-ink"
          style={{ "--i": 5 } as React.CSSProperties}
        >
          <span className="relative block h-14 w-5" aria-hidden>
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line-strong" />
            <Ball className="ball-cue absolute left-0 top-0 size-5" />
          </span>
          Scroll to kick off
        </a>
      </div>
    </section>
  );
}
