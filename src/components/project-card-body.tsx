import type { Project } from "@/content/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { formationName } from "./pitch";
/**
 * The one project card layout, used by the Pitch highlights and the Dressing
 * Room panel. Elements carry data-ref so pitch dots can highlight them.
 */
export function ProjectCardBody({
  project,
  index,
  heading: Heading = "h3",
  titleId,
}: {
  project: Project;
  index: number;
  heading?: "h2" | "h3";
  titleId?: string;
}) {

  const number = String(index + 1).padStart(2, "0");
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span>{formationName(project)}</span>
          {project.rating.some((stat) => stat.value === project.date) ? null : <span>{project.date}</span>}
        </div>
        <span
          className="font-display text-5xl font-black leading-[0.75] text-transparent [-webkit-text-stroke:1.5px_var(--heading)]"
          aria-hidden
        >
          {number}
        </span>
      </div>

      <Heading
        id={titleId}
        className="mt-3 font-display text-[clamp(2rem,3.2vw,2.75rem)] font-black uppercase leading-[0.9] tracking-[-0.01em] text-heading"
      >
        {project.name}
      </Heading>
      <p data-ref="tagline" className="ref-target mt-2 text-lg font-medium leading-snug">
        {project.tagline}
      </p>
      <p data-ref="role" className="ref-target mt-2 flex items-center gap-2 text-sm text-muted">
        <span className="grid size-5 place-items-center rounded-full bg-gold font-display text-[11px] font-black text-rm-navy" aria-hidden>
          16
        </span>
        <span>
          <span className="font-semibold text-ink">Role:</span> {project.role}
        </span>
      </p>

      <div className="flex flex-wrap items-end justify-between gap-4 pt-4">
        <ul className="flex flex-wrap items-center gap-1.5" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} data-ref={`chip:${tech}`} className="ref-target chip">
              {tech}
            </li>
          ))}
          {project.planned?.map((tech) => (
            <li key={tech} data-ref={`chip:${tech}`} className="ref-target chip chip--planned" title="Planned">
              <span className="sr-only">Planned: </span>
              {tech}
            </li>
          ))}
        </ul>
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-rm-blue px-4 text-sm font-semibold text-white ring-gold ring-offset-2 ring-offset-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0"
        >
          <GitHubIcon />
          GitHub
          <ArrowUpRightIcon width={16} height={16} />
          <span className="sr-only">: {project.name} (opens in a new tab)</span>
        </a>
      </div>
    </div>
  );
}
