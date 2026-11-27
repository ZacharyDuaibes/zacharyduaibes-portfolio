import { profile } from "@/content/profile";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { PlayerCard } from "./player-card";
import { SoccerBall } from "./soccer-ball";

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

      {/* Giant outlined shirt number, drawn as paths so it never waits on a web font. */}
      <svg
        data-hero-numeral
        aria-hidden
        viewBox="0 0 100 80"
        className="pointer-events-none absolute -right-[10vw] top-[8vh] -z-10 w-[min(110vw,56rem)] select-none opacity-80 lg:-right-[2vw] lg:top-[6vh]"
      >
        <path
          d="M13 15 L30 5 H41 V75 H26 V23 L13 28 Z M62 5 H75 Q88 5 88 18 V25 H73 V21 Q73 19 71 19 H67 Q65 19 65 21 V35 Q69 32 75 32 Q88 32 88 45 V62 Q88 75 75 75 H62 Q49 75 49 62 V18 Q49 5 62 5 Z M65 47 V59 Q65 61 67 61 H71 Q73 61 73 59 V47 Q73 45 71 45 H67 Q65 45 65 47 Z"
          fill="none"
          stroke="var(--rm-gold)"
          strokeWidth="0.3"
          strokeLinejoin="round"
        />
      </svg>

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-between gap-10">
        <div
          className="reveal-fade flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-3 py-1.5 text-heading">
            <span className="size-1.5 rounded-full bg-gold ring-1 ring-rm-navy/40" aria-hidden />
            {profile.shirtNumber} · {profile.lastName}
          </span>
          <span>{profile.position}</span>
          <span className="hidden sm:inline">{profile.location}</span>
        </div>

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-12">
          <div className="flex min-w-0 flex-col gap-8">
            <div data-hero-name className="origin-bottom-left will-change-transform">
              <h1 id="hero-title" className="font-display font-black uppercase text-heading">
                <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
                  <span className="text-[clamp(2.25rem,6.5vw,5rem)] leading-[0.9] tracking-[0.02em]">
                    {profile.firstName}
                  </span>
                </span>
                <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
                  <span className="flex items-end gap-[0.05em] whitespace-nowrap text-[clamp(4.75rem,28vw,17rem)] leading-[0.8] tracking-[-0.02em] lg:text-[min(19vw,17rem)]">
                    {profile.lastName}
                    <span
                      data-kickoff-dot
                      className="mb-[0.12em] inline-block size-[0.1em] shrink-0 rounded-full bg-gold"
                      aria-hidden
                    />
                  </span>
                </span>
              </h1>
            </div>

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

          <div className="reveal-fade" style={{ "--i": 4 } as React.CSSProperties}>
            <div data-hero-card>
              <PlayerCard />
            </div>
          </div>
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
