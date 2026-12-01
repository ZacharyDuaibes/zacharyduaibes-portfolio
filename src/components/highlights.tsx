import { projects } from "@/content/profile";
import { HighlightsController } from "./highlights-controller";
import { formationName, Pitch } from "./pitch";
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
      <div className="site-container">


        <div className="highlights-board">
          <div className="pitch-col">
            <SectionHeading title="Highlights" id="highlights-title" />

            <Pitch /><p className="mt-2 text-xs text-muted">Dashed outline = planned</p>

            <nav aria-label="Projects" className="mt-3 sm:mt-4">
              <ol className="grid grid-cols-3 gap-2">
                {projects.map((project, i) => (
                  <li key={project.id} className="min-w-0">
                    <a
                      href={`#project-${project.id}`}
                      data-formation-tab={i}
                      aria-current={i === 0 ? "true" : undefined}
                      className="formation-tab flex h-full min-h-12 flex-col justify-center rounded-xl border border-line bg-card px-3 py-2 transition-[border-color,background-color] duration-200 hover:border-accent-ink"
                    >
                      <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted">
                        {formationName(project)}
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
                  <ProjectCardBody project={project} titleId={`project-title-${project.id}`} />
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
