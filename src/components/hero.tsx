import { profile } from "@/content/profile";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { SoccerBall } from "./soccer-ball";

const links = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
];

/** Back-of-the-shirt accent: name arched over the number, kit-print style. */
function ShirtBack() {
  return (
    <svg
      data-hero-numeral
      aria-hidden
      viewBox="0 0 120 120"
      className="pointer-events-none absolute bottom-6 right-3 -z-10 w-[clamp(8.5rem,30vw,13rem)] select-none sm:right-8 lg:bottom-auto lg:right-[max(1.5rem,calc((100vw-80rem)/2))] lg:top-[15vh] lg:w-[clamp(13rem,22vw,20rem)]"
    >
      <defs>
        <path id="shirt-arc" d="M30 37 Q60 29 90 37" />
      </defs>
      <path
        d="M41 8 Q60 15 79 8 L101 17 L116 42 L101 50 L96 44 L97 114 Q60 119 23 114 L24 44 L19 50 L4 42 L19 17 Z"
        fill="var(--surface)"
        stroke="var(--rm-blue)"
        strokeOpacity="0.16"
        strokeWidth="0.5"
      />
      <path d="M41 8 Q60 17 79 8" fill="none" stroke="var(--rm-blue)" strokeOpacity="0.22" strokeWidth="0.6" />
      <text
        className="font-display"
        fontSize="9.5"
        fontWeight="800"
        letterSpacing="2.4"
        fill="var(--heading)"
        fillOpacity="0.85"
      >
        <textPath href="#shirt-arc" startOffset="50%" textAnchor="middle">
          {profile.lastName.toUpperCase()}
        </textPath>
      </text>
      <text
        x="60"
        y="98"
        textAnchor="middle"
        className="font-display"
        fontSize="64"
        fontWeight="900"
        fill="var(--rm-gold)"
        stroke="var(--rm-navy)"
        strokeWidth="1.1"
        strokeLinejoin="round"
        paintOrder="stroke"
      >
        {profile.shirtNumber}
      </text>
    </svg>
  );
}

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

      <ShirtBack />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-12">
        <div
          className="reveal-fade flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-3 py-1.5 text-heading">
            <span className="size-1.5 rounded-full bg-gold ring-1 ring-rm-navy/40" aria-hidden />
            {profile.lastName} · {profile.shirtNumber}
          </span>
          <span>Carleton CS · AI/ML</span>
          <span className="hidden sm:inline">{profile.location}</span>
        </div>

        <div data-hero-name className="origin-bottom-left will-change-transform">
          <h1
            id="hero-title"
            className="whitespace-nowrap font-display text-[clamp(4.75rem,26vw,19rem)] font-black uppercase leading-[0.8] tracking-[-0.02em] text-heading"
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
                className="inline-flex h-12 items-center gap-2 rounded-full bg-rm-blue px-5 text-sm font-semibold text-white ring-gold transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0 active:scale-[0.98]"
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
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-4 text-sm font-medium backdrop-blur-sm transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-accent-ink active:translate-y-0"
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
          className="reveal-fade group flex w-fit items-center gap-4 font-mono text-xs uppercase tracking-[0.22em] text-muted transition-colors hover:text-heading"
          style={{ "--i": 5 } as React.CSSProperties}
        >
          <span className="relative block h-16 w-7" aria-hidden>
            <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-line-strong" />
            <span data-ball-cue className="ball-cue absolute left-0 top-0 block size-7">
              <SoccerBall id="cue" axis="1 0 0" className="size-7" />
            </span>
          </span>
          Scroll to kick off
        </a>
      </div>
    </section>
  );
}
