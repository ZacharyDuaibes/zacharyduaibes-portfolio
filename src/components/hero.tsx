import { nextFixture, profile } from "@/content/profile";
import { HeroBall, KickButton } from "./hero-ball";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
import { PlayerCard } from "./player-card";
import { SoccerBall } from "./soccer-ball";

const links = [
  { href: profile.links.github, label: "GitHub", Icon: GitHubIcon, external: true },
  { href: profile.links.linkedin, label: "LinkedIn", Icon: LinkedInIcon, external: true },
  { href: `mailto:${profile.email}`, label: "Email", Icon: MailIcon, external: false },
];

const outline =
  "inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-4 text-sm font-medium backdrop-blur-sm transition-[transform,border-color,color] duration-200 hover:-translate-y-0.5 hover:border-gold hover:text-accent-ink active:translate-y-0";

export function Hero() {
  return (
    <section
      id="top"
      data-hero
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-24 sm:px-8 sm:pt-28"
    >
      <div data-hero-pitch className="pitch-bg absolute -inset-y-24 inset-x-0 -z-10" aria-hidden />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-10">
        <div
          className="reveal-fade flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs uppercase tracking-[0.16em] text-muted"
          style={{ "--i": 0 } as React.CSSProperties}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-3 py-1.5 font-semibold text-heading">
            <span className="size-1.5 rounded-full bg-gold ring-1 ring-rm-navy/40" aria-hidden />
            {profile.shirtNumber} · {profile.lastName}
          </span>
          <span>{profile.position}</span>
        </div>

        <div className="grid flex-1 content-center gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-14">
          <div className="flex min-w-0 flex-col gap-7">
            <div data-hero-name className="relative isolate origin-bottom-left">
              {/* Giant outlined 16, drawn as paths (no font wait) and sized to the name block so it is never clipped. */}
              <svg
                data-hero-numeral
                aria-hidden
                viewBox="0 0 100 80"
                preserveAspectRatio="xMaxYMid meet"
                className="pointer-events-none absolute -top-[22%] right-0 -z-10 h-[140%] w-auto max-w-full select-none"
              >
                <path
                  d="M13 15 L30 5 H41 V75 H26 V23 L13 28 Z M62 5 H75 Q88 5 88 18 V25 H73 V21 Q73 19 71 19 H67 Q65 19 65 21 V35 Q69 32 75 32 Q88 32 88 45 V62 Q88 75 75 75 H62 Q49 75 49 62 V18 Q49 5 62 5 Z M65 47 V59 Q65 61 67 61 H71 Q73 61 73 59 V47 Q73 45 71 45 H67 Q65 45 65 47 Z"
                  fill="none"
                  stroke="var(--rm-gold)"
                  strokeWidth="0.5"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 id="hero-title" className="w-fit font-display font-black uppercase text-heading">
                <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
                  <span className="text-[clamp(2.25rem,6.5vw,5rem)] leading-[0.9] tracking-[0.02em]">
                    {profile.firstName}
                  </span>
                </span>
                <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
                  <span className="flex items-end gap-[0.04em] whitespace-nowrap text-[clamp(4.25rem,24vw,15rem)] leading-[0.8] tracking-[-0.02em] lg:text-[min(15vw,15rem)]">
                    {profile.lastName}
                    <span className="mb-[0.05em] inline-flex">
                      <HeroBall>
                        <SoccerBall id="hero" className="size-full drop-shadow-[0_6px_6px_rgb(0_39_76/0.3)]" />
                      </HeroBall>
                    </span>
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
              aria-label="Actions"
            >
              <li>
                <KickButton />
              </li>
              <li>
                <a href={profile.links.resume} download className={outline}>
                  <DownloadIcon />
                  Résumé
                </a>
              </li>
              {links.map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={outline}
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

        <div className="reveal-fade" style={{ "--i": 5 } as React.CSSProperties}>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-muted">Next fixture</h2>
          <dl className="mt-3 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {nextFixture.map((item) => (
              <div key={item.label} className="flex flex-col gap-1 bg-card px-5 py-4">
                <dt className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                  {item.live ? <span className="live-dot size-1.5 rounded-full bg-rm-red" aria-hidden /> : null}
                  {item.label}
                </dt>
                <dd className="font-medium leading-snug text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
