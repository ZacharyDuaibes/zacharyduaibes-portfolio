import { profile } from "@/content/profile";
import { HeroBall, KickButton } from "./hero-ball";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./icons";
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
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 pb-12 pt-28 sm:px-8 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-7xl flex-1 content-center items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,0.62fr)] lg:gap-16">
        <div className="flex min-w-0 flex-col gap-7">
          <p
            className="reveal-fade font-mono text-xs font-semibold uppercase tracking-[0.18em] text-muted"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            Backend · Infra · ML
          </p>

          <h1 id="hero-title" data-hero-name className="w-fit font-display font-black uppercase text-heading">
            <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
              <span className="text-[clamp(2.25rem,6.5vw,5rem)] leading-[0.9] tracking-[0.02em]">{profile.firstName}</span>
            </span>
            <span className="reveal-line" style={{ "--i": 1 } as React.CSSProperties}>
              <span className="whitespace-nowrap text-[clamp(4rem,22vw,13.5rem)] leading-[0.8] tracking-[-0.02em] lg:text-[min(12.5vw,13.5rem)]">
                {profile.lastName}
              </span>
            </span>
          </h1>

          <p
            className="reveal-fade max-w-xl text-xl leading-snug text-ink-soft sm:text-2xl"
            style={{ "--i": 3 } as React.CSSProperties}
          >
            Computer Science at Carleton. Open to Summer 2027 internships.
          </p>

          <div className="reveal-fade flex flex-wrap items-center gap-3" style={{ "--i": 4 } as React.CSSProperties}>
            <KickButton />
            <a
              href={profile.links.resume}
              download
              className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-semibold text-heading transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-gold active:translate-y-0"
            >
              <DownloadIcon />
              Résumé
            </a>
            <ul className="ml-1 flex items-center gap-1" aria-label="Profiles">
              {links.map(({ href, label, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="grid size-10 place-items-center rounded-full text-ink-soft transition-colors duration-200 hover:bg-card hover:text-heading"
                  >
                    <Icon width={18} height={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* The 16 sits in its own column: behind the scene, never under the letters. The ball rests on its spot in front of it. */}
        <div className="hero-stage reveal-fade relative mx-auto aspect-[5/4] w-full max-w-[17rem] sm:max-w-[22rem] lg:max-w-[30rem]" style={{ "--i": 2 } as React.CSSProperties}>
          <svg
            data-hero-numeral
            aria-hidden
            viewBox="0 0 100 80"
            className="pointer-events-none absolute inset-0 size-full select-none"
          >
            <path
              d="M13 15 L30 5 H41 V75 H26 V23 L13 28 Z M62 5 H75 Q88 5 88 18 V25 H73 V21 Q73 19 71 19 H67 Q65 19 65 21 V35 Q69 32 75 32 Q88 32 88 45 V62 Q88 75 75 75 H62 Q49 75 49 62 V18 Q49 5 62 5 Z M65 47 V59 Q65 61 67 61 H71 Q73 61 73 59 V47 Q73 45 71 45 H67 Q65 45 65 47 Z"
              fill="none"
              stroke="var(--rm-gold)"
              strokeWidth="0.5"
              strokeLinejoin="round"
            />
          </svg>
          <div className="hero-spot absolute -left-[6%] bottom-[1%] w-[14%]">
            <span className="hero-spot__shadow" aria-hidden />
            <span className="relative block aspect-square w-full">
              <HeroBall>
                <SoccerBall id="hero" className="size-full" />
              </HeroBall>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
