import { projects } from "@/content/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { DashboardMock, FleetMapMock, TerminalMock } from "./project-visuals";
import { SectionHeading } from "./section-heading";

// Kit colours are fixed per card (not theme-dependent), like real kits.
const kits = [
  {
    name: "Home kit",
    tag: "bg-white text-rm-navy ring-rm-navy/25",
    card: "bg-white text-rm-navy ring-1 ring-rm-navy/12",
    heading: "text-rm-blue",
    muted: "text-[#4a5e7a]",
    number: "[-webkit-text-stroke:1.5px_var(--rm-blue)]",
    chip: "border-rm-navy/20 text-rm-navy",
    bullet: "bg-rm-gold ring-1 ring-rm-navy/30",
    button: "bg-rm-blue text-white",
    Visual: TerminalMock,
  },
  {
    name: "Away kit",
    tag: "bg-rm-blue text-white ring-white/55",
    card: "bg-rm-blue text-white ring-1 ring-white/10",
    heading: "text-white",
    muted: "text-[#d6e4f5]",
    number: "[-webkit-text-stroke:1.5px_var(--rm-gold)]",
    chip: "border-white/30 text-white",
    bullet: "bg-rm-gold",
    button: "bg-rm-gold text-rm-navy",
    Visual: DashboardMock,
  },
  {
    name: "Third kit",
    tag: "bg-rm-gold text-rm-navy ring-rm-navy/45",
    card: "bg-rm-gold text-rm-navy ring-1 ring-rm-navy/10",
    heading: "text-rm-navy",
    muted: "text-[#2a3a55]",
    number: "[-webkit-text-stroke:1.5px_var(--rm-navy)]",
    chip: "border-rm-navy/30 text-rm-navy",
    bullet: "bg-rm-navy",
    button: "bg-rm-navy text-white",
    Visual: FleetMapMock,
  },
];

export function Highlights() {
  return (
    <section
      id="highlights"
      data-highlights
      aria-labelledby="highlights-title"
      className="highlights relative py-24 sm:py-32 lg:pt-40 lg:pb-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="03" label="Projects" title="Highlights" id="highlights-title" />
      </div>

      <div data-highlights-pin className="highlights-pin mt-14 lg:mt-20">
        <ol data-stack className="kit-stack mx-auto w-full max-w-7xl px-5 sm:px-8">
          {projects.map((project, i) => {
            const kit = kits[i % kits.length];
            const { Visual } = kit;
            return (
              <li key={project.name} data-stack-card style={{ zIndex: i + 1 }}>
                <div data-card-inner className="relative origin-top will-change-transform">
                  <article
                    data-kit-card
                    className={`kit-card group relative overflow-hidden rounded-[1.75rem] ${kit.card}`}
                  >
                    <div className="relative z-[2] grid h-full gap-8 p-6 sm:p-8 md:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-10 lg:p-10">
                      <div className="flex min-w-0 flex-col">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex flex-col gap-2.5">
                            <span
                              className={`w-fit rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ring-1 ${kit.tag}`}
                            >
                              {kit.name}
                            </span>
                            <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${kit.muted}`}>
                              {project.date}
                            </span>
                          </div>
                          <span
                            data-kit-number
                            className={`font-display text-[clamp(4rem,8vw,6.5rem)] font-black leading-[0.8] text-transparent ${kit.number}`}
                            aria-hidden
                          >
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {project.badge ? (
                          <p className="mt-4 w-fit rounded-full border border-current px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]">
                            {project.badge}
                          </p>
                        ) : null}

                        <h3
                          className={`mt-4 font-display text-[clamp(2.4rem,4.6vw,4rem)] font-black uppercase leading-[0.88] tracking-[-0.01em] ${kit.heading}`}
                        >
                          {project.name}
                        </h3>
                        <p className="mt-3 max-w-xl text-lg font-medium leading-snug">{project.tagline}</p>

                        <ul className={`mt-5 flex max-w-xl flex-col gap-2.5 text-[15px] leading-relaxed ${kit.muted}`}>
                          {project.points.map((point) => (
                            <li key={point} className="relative pl-5">
                              <span
                                className={`absolute left-0 top-[0.6em] size-2 rounded-full ${kit.bullet}`}
                                aria-hidden
                              />
                              {point}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-auto flex flex-wrap items-end justify-between gap-5 pt-6">
                          <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                            {project.stack.map((tech) => (
                              <li
                                key={tech}
                                className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${kit.chip}`}
                              >
                                {tech}
                              </li>
                            ))}
                            {project.planned?.map((tech) => (
                              <li
                                key={tech}
                                className={`rounded-full border border-dashed px-2.5 py-1 font-mono text-[11px] ${kit.chip}`}
                              >
                                <span className="sr-only">Planned: </span>
                                {tech}
                              </li>
                            ))}
                            {project.planned ? (
                              <li
                                className={`self-center pl-1 font-mono text-[10px] uppercase tracking-[0.18em] ${kit.muted}`}
                                aria-hidden
                              >
                                Dashed = planned
                              </li>
                            ) : null}
                          </ul>
                          <a
                            href={project.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex h-12 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-semibold ring-rm-gold ring-offset-2 ring-offset-transparent transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0 ${kit.button}`}
                          >
                            <GitHubIcon />
                            View on GitHub
                            <ArrowUpRightIcon width={16} height={16} />
                            <span className="sr-only">: {project.name} (opens in a new tab)</span>
                          </a>
                        </div>
                      </div>

                      <div data-kit-visual className="min-h-0">
                        <Visual />
                      </div>
                    </div>
                  </article>
                  <div
                    data-card-shade
                    className="pointer-events-none absolute inset-0 z-10 rounded-[1.75rem] bg-rm-navy-deep opacity-0"
                    aria-hidden
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
