import { projects } from "@/content/profile";
import { HighlightsController } from "./highlights-controller";
import { formationName, LINE_LEGEND, Pitch } from "./pitch";
import { ProjectCardBody } from "./project-card-body";
import { SectionHeading } from "./section-heading";

/**
 * Two columns on large screens: the pitch stays in view (sticky) while the
 * project cards scroll past; the card in view sets the formation. Phones get the
 * pitch above the cards, switched with the tabs.
 */
export function Highlights() {
  return (
    <section
      id="highlights"
      data-highlights
      aria-labelledby="highlights-title"
      className="highlights relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="03" label="Projects" title="Highlights" id="highlights-title" />

        <div className="highlights-board mt-10 lg:mt-12">
          <div className="pitch-col">
            <div className="flex items-center justify-between gap-4 pb-3 font-mono text-xs uppercase tracking-[0.14em] text-muted">
              <span>Team sheet</span>
              <span className="formation-labels inline-grid text-right" aria-hidden>
                {projects.map((project, i) => (
                  <span key={project.id} data-formation-label={i} className="formation-label [grid-area:1/1]">
                    {project.short} · <span className="font-semibold text-heading">{formationName(project)}</span>
                  </span>
                ))}
              </span>
            </div>

            <Pitch />

            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-muted" aria-label="How to read the pitch">
              {LINE_LEGEND.map(({ line, label }) => (
                <li key={line} className="inline-flex items-center gap-2">
                  <span className={`legend-swatch legend-swatch--${line}`} aria-hidden />
                  <span className="capitalize">{line}</span>
                  <span className="text-ink">{label}</span>
                </li>
              ))}
              <li className="inline-flex items-center gap-2">
                <span className="legend-swatch legend-swatch--me" aria-hidden />
                <span className="text-ink">16 · Me</span>
              </li>
            </ul>

            <nav aria-label="Projects" className="mt-4">
              <ol className="grid grid-cols-3 gap-2">
                {projects.map((project, i) => (
                  <li key={project.id}>
                    <a
                      href={`#project-${project.id}`}
                      data-formation-tab={i}
                      aria-current={i === 0 ? "true" : undefined}
                      className="formation-tab flex min-h-12 flex-col justify-center rounded-xl border border-line bg-card px-3 py-2 transition-[border-color,background-color] duration-200 hover:border-rm-blue"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                        {String(i + 1).padStart(2, "0")} · {formationName(project)}
                      </span>
                      <span className="text-sm font-semibold leading-tight text-heading">{project.short}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <ol className="project-stack" aria-label="Projects">
            {projects.map((project, i) => (
              <li
                key={project.id}
                id={`project-${project.id}`}
                data-project-card={i}
                data-kit-card
                className="project-slot"
              >
                <article aria-labelledby={`project-title-${project.id}`} className="card rounded-[1.5rem] p-6 sm:p-7">
                  <ProjectCardBody project={project} index={i} titleId={`project-title-${project.id}`} />
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <HighlightsController />
    </section>
  );
}
