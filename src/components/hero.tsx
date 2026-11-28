import { profile } from "@/content/profile";
import { HeroBall, KickButton } from "./hero-ball";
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
      className="relative isolate flex min-h-svh items-center overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pb-20"
    >
      <div data-hero-pitch className="hero-pitch-bg pointer-events-none absolute -inset-y-24 inset-x-0 -z-10" aria-hidden />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14 xl:gap-24">
        <div className="min-w-0">
          <p className="relative z-10 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink sm:text-sm">
            Backend · Infra · ML
          </p>

          <div className="hero-lockup mt-5">
            <div data-hero-name className="relative isolate origin-bottom-left">
              <svg
                data-hero-numeral
                aria-hidden
                viewBox="0 0 100 80"
                preserveAspectRatio="xMaxYMid meet"
                className="hero-numeral pointer-events-none absolute -z-10 select-none"
              >
                <path
                  d="M13 15 L30 5 H41 V75 H26 V23 L13 28 Z M62 5 H75 Q88 5 88 18 V25 H73 V21 Q73 19 71 19 H67 Q65 19 65 21 V35 Q69 32 75 32 Q88 32 88 45 V62 Q88 75 75 75 H62 Q49 75 49 62 V18 Q49 5 62 5 Z M65 47 V59 Q65 61 67 61 H71 Q73 61 73 59 V47 Q73 45 71 45 H67 Q65 45 65 47 Z"
                  className="hero-numeral__outline"
                  fill="none"
                  stroke="var(--rm-gold)"
                  strokeWidth="0.65"
                  strokeLinejoin="round"
                />
              </svg>
              <h1 id="hero-title" className="hero-wordmark w-fit font-display font-black uppercase text-heading">
                <span className="reveal-line"><span>{profile.firstName} </span></span>
                <span className="reveal-line"><span>{profile.lastName}</span></span>
              </h1>
            </div>
          </div>

          <p className="mt-5 max-w-xl text-lg leading-snug text-ink-soft sm:mt-7 sm:text-xl">
            Computer Science at Carleton. Open to Summer 2027 internships.
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 pr-12 sm:mt-7 sm:pr-0">
            <div className="flex flex-wrap items-center gap-2">
              <KickButton />
              <a
                href={profile.links.resume}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong bg-bg px-4 text-sm font-medium hover:border-rm-blue hover:text-accent-ink"
              >
                <DownloadIcon width={16} height={16} />
                Résumé
              </a>
            </div>
            <ul className="flex items-center gap-1" aria-label="Contact links">
              {links.map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-10 place-items-center rounded-full text-ink-soft hover:bg-surface hover:text-accent-ink"
                  >
                    <Icon width={17} height={17} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative">
          <div data-hero-card>
            <div className="hero-card-entrance">
              <PlayerCard />
            </div>
          </div>
          <div data-hero-spot className="hero-spot absolute right-1 -top-[5.25rem] size-10 sm:right-6 lg:top-auto lg:-bottom-14 lg:-left-14 lg:size-12">
            <HeroBall>
              <SoccerBall id="hero" className="size-full" />
            </HeroBall>
          </div>
        </div>
      </div>
    </section>
  );
}
