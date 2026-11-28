import type { Project } from "@/content/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { formationName } from "./pitch";
import { DashboardMock, FleetMapMock, TerminalMock } from "./project-visuals";

const VISUALS: Record<string, () => React.JSX.Element> = {
  "terminal-ai": TerminalMock,
  "stock-engine": DashboardMock,
  polaris: FleetMapMock,
};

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
  const Visual = VISUALS[project.id];
  const number = String(index + 1).padStart(2, "0");
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
          <span className="font-semibold text-ink">Project {number}</span>
          <span>{formationName(project)}</span>
          <span>{project.date}</span>
          {project.badge ? (
            <span className="rounded-full bg-rm-navy px-2.5 py-1 font-semibold text-gold dark:bg-rm-gold dark:text-rm-navy">
              {project.badge}
            </span>
          ) : null}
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
          <span className="font-semibold text-ink">My role:</span> {project.role}
        </span>
      </p>

      <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed text-ink-soft">
        {project.points.map((point, i) => (
          <li key={point} data-ref={`bullet:${i}`} className="ref-target relative pl-5">
            <span className="absolute left-0 top-[0.62em] size-2 rounded-full bg-rm-blue" aria-hidden />
            {point}
          </li>
        ))}
      </ul>

      <div data-visual className="card-visual mt-5" aria-hidden>
        <Visual />
      </div>

      <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-line py-3">
        {project.rating.map((r) => (
          <div key={r.label} className="flex min-w-0 flex-col-reverse">
            <dt className="mt-0.5 font-mono text-xs uppercase tracking-[0.12em] text-muted">{r.label}</dt>
            <dd className="font-display text-lg font-extrabold uppercase leading-tight tracking-wide text-ink">{r.value}</dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-end justify-between gap-4 pt-4">
        <ul className="flex flex-wrap items-center gap-1.5" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <li key={tech} data-ref={`chip:${tech}`} className="ref-target chip">
              {tech}
            </li>
          ))}
          {project.planned?.map((tech) => (
            <li key={tech} data-ref={`chip:${tech}`} className="ref-target chip chip--planned">
              <span className="sr-only">Planned: </span>
              {tech}
            </li>
          ))}
          {project.planned ? (
            <li className="pl-1 font-mono text-xs uppercase tracking-[0.12em] text-muted" aria-hidden>
              Dashed = planned
            </li>
          ) : null}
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
