import { projects } from "@/content/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { FORMATIONS, Pitch } from "./pitch";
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
    rule: "border-rm-navy/12",
    button: "bg-rm-blue text-white",
    visualWrap: "",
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
    rule: "border-white/20",
    button: "bg-rm-gold text-rm-navy",
    visualWrap: "rounded-2xl bg-rm-blue",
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
    rule: "border-rm-navy/20",
    button: "bg-rm-navy text-white",
    visualWrap: "",
    Visual: FleetMapMock,
  },
];

const slug = (name: string) => `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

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

      <div data-highlights-pin className="highlights-pin mt-12 lg:mt-16">
        <div className="pitch-board mx-auto w-full max-w-7xl px-5 sm:px-8">
          <div className="pitch-col">
            <div className="flex items-center justify-between gap-4 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>Team sheet</span>
              <span className="formation-labels relative inline-grid text-right">
                {projects.map((project, i) => (
                  <span key={project.name} data-formation-label className="formation-label [grid-area:1/1]">
                    Formation{" "}
                    <span className="font-semibold text-heading">{FORMATIONS[i % FORMATIONS.length].name}</span>
                  </span>
                ))}
              </span>
            </div>
            <Pitch />
            <nav aria-label="Projects" className="mt-3">
              <ol className="grid grid-cols-3 gap-2">
                {projects.map((project, i) => (
                  <li key={project.name}>
                    <a
                      href={`#${slug(project.name)}`}
                      data-formation-tab={i}
                      aria-current={i === 0 ? "true" : undefined}
                      className="formation-tab flex min-h-12 flex-col justify-center rounded-xl border border-line px-3 py-2 transition-[border-color,background-color,color] duration-200 hover:border-gold"
                    >
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {String(i + 1).padStart(2, "0")} · {FORMATIONS[i % FORMATIONS.length].name}
                      </span>
                      <span className="truncate text-sm font-semibold text-heading">{project.name}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <ol data-stack className="kit-stack">
            {projects.map((project, i) => {
              const kit = kits[i % kits.length];
              const { Visual } = kit;
              const formation = FORMATIONS[i % FORMATIONS.length].name;
              return (
                <li key={project.name} id={slug(project.name)} data-stack-card data-kit-card className="kit-slot">
                  <article
                    data-tilt
                    className={`kit-card group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-6 sm:p-8 ${kit.card}`}
                  >
                    <div className="relative z-[2] flex h-full min-w-0 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] ring-1 ${kit.tag}`}
                          >
                            {kit.name}
                          </span>
                          <span className={`font-mono text-[11px] uppercase tracking-[0.2em] ${kit.muted}`}>
                            {project.date} · {formation}
                          </span>
                          {project.badge ? (
                            <span className="rounded-full border border-current px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em]">
                              {project.badge}
                            </span>
                          ) : null}
                        </div>
                        <span
                          data-kit-number
                          className={`font-display text-[clamp(3.5rem,6vw,5.25rem)] font-black leading-[0.75] text-transparent ${kit.number}`}
                          aria-hidden
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3
                        className={`mt-3 font-display text-[clamp(2.2rem,3.8vw,3.4rem)] font-black uppercase leading-[0.88] tracking-[-0.01em] ${kit.heading}`}
                      >
                        {project.name}
                      </h3>
                      <p className="mt-2 max-w-xl text-lg font-medium leading-snug">{project.tagline}</p>

                      <ul className={`mb-6 mt-4 flex max-w-2xl flex-col gap-2 text-[15px] leading-relaxed ${kit.muted}`}>
                        {project.points.map((point) => (
                          <li key={point} className="relative pl-5">
                            <span className={`absolute left-0 top-[0.6em] size-2 rounded-full ${kit.bullet}`} aria-hidden />
                            {point}
                          </li>
                        ))}
                      </ul>

                      <div className={`mt-auto border-y py-3 ${kit.rule}`}>
                        <p className={`font-mono text-[10px] uppercase tracking-[0.22em] ${kit.muted}`}>Match rating</p>
                        <dl className="mt-2 grid grid-cols-3 gap-3">
                          {project.rating.map((r) => (
                            <div key={r.label} className="flex min-w-0 flex-col-reverse">
                              <dt className={`mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] ${kit.muted}`}>
                                {r.label}
                              </dt>
                              <dd className="font-display text-lg font-extrabold uppercase leading-tight tracking-wide">
                                {r.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>

                      <div className="flex flex-wrap items-end justify-between gap-4 pt-5">
                        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
                          {project.stack.map((tech) => (
                            <li key={tech} className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${kit.chip}`}>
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
                  </article>
                  <div data-kit-visual className={`kit-visual ${kit.visualWrap}`}>
                    <Visual />
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
