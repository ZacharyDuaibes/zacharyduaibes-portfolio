import { experience, projects, skills } from "@/content/profile";
import { SectionHeading } from "./section-heading";
import { KIT_ROTATION, MiniKit } from "./shirt";

const positions = ["Attack", "Midfield", "Defence", "Keeper"];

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
            <div key={group.group} data-fade className="rounded-2xl border border-line bg-bg p-5 sm:p-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">{positions[gi]}</p>
              <h3 className="mt-1 text-lg font-semibold">{group.group}</h3>
              <ol className="mt-4">
                {group.items.map((item, ii) => {
                  const number = String(offsets[gi] + ii + 1).padStart(2, "0");
                  const { seen, planned } = appearances(item);
                  return (
                    <li
                      key={item}
                      className="squad-row group relative flex items-center gap-3 border-b border-line py-2 last:border-b-0"
                    >
                      <MiniKit
                        kit={KIT_ROTATION[gi % KIT_ROTATION.length]}
                        number={number}
                        className="size-8 shrink-0 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                      />
                      <span className="min-w-0 flex-1 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1">
                        {item}
                      </span>
                      <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
                        {seen.length ? `${seen.length} cap${seen.length > 1 ? "s" : ""}` : ""}
                      </span>
                      <span className="sr-only">
                        {seen.length ? `Used at ${seen.join(", ")}.` : ""}
                        {planned.length ? ` Planned for ${planned.join(", ")}.` : ""}
                      </span>
                      {seen.length || planned.length ? (
                        <span
                          aria-hidden
                          className="squad-card pointer-events-none absolute bottom-[calc(100%-0.25rem)] left-9 z-20 w-max max-w-[15rem] translate-y-1 rounded-xl bg-rm-navy px-3 py-2 text-xs leading-relaxed text-white opacity-0 shadow-[0_16px_30px_-12px_rgb(0_22_48/0.6)] ring-1 ring-white/10 transition-[opacity,transform] duration-200 group-hover:translate-y-0 group-hover:opacity-100"
                        >
                          {seen.length ? (
                            <>
                              <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-rm-gold">Seen at</span>
                              {seen.join(" · ")}
                            </>
                          ) : null}
                          {planned.length ? (
                            <span className="mt-1 block text-[#b9cbe3]">Planned: {planned.join(" · ")}</span>
                          ) : null}
                        </span>
                      ) : null}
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
