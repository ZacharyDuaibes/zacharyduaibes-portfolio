import { projects } from "@/content/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { SectionHeading } from "./section-heading";

const kits = [
  {
    name: "Home kit",
    card: "bg-surface text-ink border border-line",
    muted: "text-muted",
    chip: "border-line-strong text-ink-soft",
    accent: "text-gold-ink",
    button: "bg-ink text-bg hover:bg-ink-soft",
    board: "text-ink",
  },
  {
    name: "Away kit",
    card: "bg-band text-band-ink dark:bg-[#14264f]",
    muted: "text-band-muted",
    chip: "border-band-line text-band-muted",
    accent: "text-gold",
    button: "bg-gold text-[#0a1a3f] hover:brightness-110",
    board: "text-band-ink",
  },
  {
    name: "Third kit",
    card: "bg-gold text-[#0a1a3f]",
    muted: "text-[#3a2c05]",
    chip: "border-[#0a1a3f]/30 text-[#0a1a3f]",
    accent: "text-[#0a1a3f]",
    button: "bg-[#0a1a3f] text-[#f4f1e8] hover:bg-[#1b2c55]",
    board: "text-[#0a1a3f]",
  },
];

// Decorative formations for the tactics-board panel on each card.
const formations: { label: string; dots: [number, number][] }[] = [
  {
    label: "4-3-3",
    dots: [
      [50, 92], [18, 74], [39, 77], [61, 77], [82, 74],
      [30, 54], [50, 57], [70, 54], [22, 30], [50, 24], [78, 30],
    ],
  },
  {
    label: "4-4-2",
    dots: [
      [50, 92], [18, 74], [39, 77], [61, 77], [82, 74],
      [16, 50], [39, 54], [61, 54], [84, 50], [38, 26], [62, 26],
    ],
  },
  {
    label: "3-5-2",
    dots: [
      [50, 92], [28, 76], [50, 79], [72, 76], [12, 52],
      [32, 56], [50, 48], [68, 56], [88, 52], [38, 26], [62, 26],
    ],
  },
];

function TacticsBoard({ index, className }: { index: number; className: string }) {
  const formation = formations[index % formations.length];
  return (
    <div className={`relative h-full min-h-[18rem] ${className}`} aria-hidden>
      <svg viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 size-full opacity-35">
        <g fill="none" stroke="currentColor" strokeWidth="0.5" vectorEffect="non-scaling-stroke">
          <rect x="2" y="2" width="96" height="116" rx="1" />
          <line x1="2" y1="60" x2="98" y2="60" />
          <circle cx="50" cy="60" r="12" />
          <rect x="26" y="2" width="48" height="18" />
          <rect x="38" y="2" width="24" height="7" />
          <rect x="26" y="100" width="48" height="18" />
          <rect x="38" y="111" width="24" height="7" />
        </g>
      </svg>
      <div className="absolute inset-0">
        {formation.dots.map(([x, y], i) => (
          <span
            key={i}
            className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-transform duration-500 group-hover:scale-125"
            style={{ left: `${x}%`, top: `${y}%`, transitionDelay: `${i * 25}ms` }}
          />
        ))}
      </div>
      <span className="absolute bottom-3 right-3 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
        {formation.label}
      </span>
    </div>
  );
}

export function Highlights() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-title"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="03" label="Projects" title="Highlights" id="highlights-title" />

        <ol data-stack className="mt-14 flex flex-col gap-8 pb-[6vh] lg:mt-20 lg:gap-[14vh]">
          {projects.map((project, i) => {
            const kit = kits[i % kits.length];
            return (
              <li
                key={project.name}
                data-stack-card
                className="stack-card"
                style={{ "--i": i } as React.CSSProperties}
              >
                <article
                  data-card-inner
                  className={`group relative origin-top overflow-hidden rounded-3xl ${kit.card} will-change-transform`}
                >
                  <div
                    data-card-shade
                    className="pointer-events-none absolute inset-0 z-10 bg-[#060d1f] opacity-0"
                    aria-hidden
                  />
                  <div className="grid md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:min-h-[min(72vh,560px)]">
                    <div className="flex flex-col p-6 sm:p-10">
                      <div className={`flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] ${kit.muted}`}>
                        <span className={`font-display text-3xl font-black tracking-normal ${kit.accent}`}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{kit.name}</span>
                        <span aria-hidden>·</span>
                        <span>{project.date}</span>
                      </div>

                      {project.badge ? (
                        <p className="mt-5 w-fit rounded-full border border-current px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em]">
                          {project.badge}
                        </p>
                      ) : null}

                      <h3 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.75rem)] font-black uppercase leading-[0.88] tracking-[-0.01em]">
                        {project.name}
                      </h3>
                      <p className="mt-3 max-w-xl text-lg leading-snug">{project.tagline}</p>

                      <ul className={`mt-6 flex max-w-xl flex-col gap-3 text-[15px] leading-relaxed ${kit.muted}`}>
                        {project.points.map((point) => (
                          <li key={point} className="relative pl-5">
                            <span className="absolute left-0 top-[0.62em] size-1.5 rounded-full bg-current" aria-hidden />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-auto flex flex-wrap items-end justify-between gap-6 pt-8">
                        <ul className="flex flex-wrap gap-2" aria-label="Tech stack">
                          {project.stack.map((tech) => (
                            <li
                              key={tech}
                              className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${kit.chip}`}
                            >
                              {tech}
                            </li>
                          ))}
                        </ul>
                        <a
                          href={project.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold transition-[transform,background-color,filter] duration-200 hover:-translate-y-0.5 active:translate-y-0 ${kit.button}`}
                        >
                          <GitHubIcon />
                          View on GitHub
                          <ArrowUpRightIcon width={16} height={16} />
                          <span className="sr-only">: {project.name} (opens in a new tab)</span>
                        </a>
                      </div>
                    </div>

                    <TacticsBoard
                      index={i}
                      className={`hidden border-l border-current/10 md:block ${kit.board}`}
                    />
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
