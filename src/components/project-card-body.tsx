import type { Project } from "@/content/profile";
import { ArrowUpRightIcon, GitHubIcon } from "./icons";
import { DashboardMock, FleetMapMock, TerminalMock } from "./project-visuals";

const VISUALS: Record<string, () => React.JSX.Element> = {
  "terminal-ai": TerminalMock,
  "stock-engine": DashboardMock,
  polaris: FleetMapMock,
};

/** The one project card layout, used by the Pitch highlights and the Dressing Room panel. */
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
  return (
    <div className="flex min-w-0 flex-col">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <Heading
          id={titleId}
          className="flex items-baseline gap-3 font-display text-[clamp(1.9rem,3vw,2.5rem)] font-black uppercase leading-[0.9] tracking-[-0.01em] text-heading"
        >
          <span className="text-accent-ink">{String(index + 1).padStart(2, "0")}</span>
          {project.name}
        </Heading>
        {project.badge ? (
          <span className="chip gap-2 font-semibold">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden />
            {project.badge}
          </span>
        ) : null}
      </div>

      <p className="mt-3 text-lg font-medium leading-snug">{project.tagline}</p>

      <ul className="mt-4 flex flex-col gap-2 text-[15px] leading-relaxed text-ink-soft">
        {project.points.map((point) => (
          <li key={point} className="relative pl-5">
            <span className="absolute left-0 top-[0.62em] size-2 rounded-full bg-rm-blue" aria-hidden />
            {point}
          </li>
        ))}
      </ul>

      <div data-visual className="card-visual mt-5" aria-hidden>
        <Visual />
      </div>

      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex h-11 w-fit items-center gap-2 rounded-full bg-rm-blue px-4 text-sm font-semibold text-white ring-gold ring-offset-2 ring-offset-card transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:ring-2 active:translate-y-0"
      >
        <GitHubIcon />
        GitHub
        <ArrowUpRightIcon width={16} height={16} />
        <span className="sr-only">: {project.name} (opens in a new tab)</span>
      </a>
    </div>
  );
}
