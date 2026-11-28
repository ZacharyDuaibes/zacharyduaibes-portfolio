import { experience, projects, skills } from "@/content/profile";
import { SectionHeading } from "./section-heading";

export const SQUAD_LINES = ["attack", "midfield", "defence", "keeper"] as const;

const offsets = skills.map((_, gi) =>
  skills.slice(0, gi).reduce((sum, group) => sum + group.items.length, 0)
);

const norm = (s: string) => s.toLowerCase().replace(/\.js$/, "").trim();

/** Where a skill appears on the résumé: role stacks/titles and project stacks. */
function appearances(skill: string) {
  const names = skill.split("/").map(norm);
  const hit = (tech: string) => names.includes(norm(tech));
  const seen = [
    ...experience
      .filter((r) => r.stack.some(hit) || names.some((n) => n.length > 2 && r.title.toLowerCase().includes(n)))
      .map((r) => r.org),
    ...projects.filter((p) => p.stack.some(hit)).map((p) => p.name),
  ];
  const planned = projects.filter((p) => p.planned?.some(hit)).map((p) => p.name);
  return { seen: [...new Set(seen)], planned };
}

export function Squad() {
  return (
    <section
      id="squad"
      aria-labelledby="squad-title"
      className="relative border-t border-line px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="04" label="Skills" title="The squad" id="squad-title" />
        <p data-fade className="mt-6 max-w-2xl text-ink-soft">
          Every skill from the résumé, numbered like a team sheet. Caps count the roles and projects that use it.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {skills.map((group, gi) => (
            <div key={group.group} data-fade className="card rounded-2xl p-5 sm:p-6">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">
                <span className={`legend-swatch legend-swatch--${SQUAD_LINES[gi]}`} aria-hidden />
                {SQUAD_LINES[gi]}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{group.group}</h3>
              <ol className="mt-4">
                {group.items.map((item, ii) => {
                  const number = String(offsets[gi] + ii + 1).padStart(2, "0");
                  const { seen, planned } = appearances(item);
                  return (
                    <li
                      key={item}
                      data-seen={seen.length ? seen.join(" · ") : undefined}
                      data-planned={planned.length ? planned.join(" · ") : undefined}
                      className="squad-row group relative flex items-center gap-3 border-b border-line py-2 last:border-b-0"
                    >
                      <span className={`squad-badge squad-badge--${SQUAD_LINES[gi]}`} aria-hidden>
                        {number}
                      </span>
                      <span className="min-w-0 flex-1 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1">
                        {item}
                      </span>
                      {seen.length ? (
                        <span className="shrink-0 font-mono text-xs uppercase tracking-[0.12em] text-muted">
                          {seen.length} cap{seen.length > 1 ? "s" : ""}
                          <span className="sr-only">: used at {seen.join(", ")}.</span>
                        </span>
                      ) : null}
                      {planned.length ? <span className="sr-only">Planned for {planned.join(", ")}.</span> : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
