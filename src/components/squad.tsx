import { skills } from "@/content/profile";
import { SectionHeading } from "./section-heading";

export const SQUAD_LINES = ["attack", "midfield", "defence", "keeper"] as const;

const offsets = skills.map((_, gi) =>
  skills.slice(0, gi).reduce((sum, group) => sum + group.items.length, 0)
);

export function Squad() {
  return (
    <section
      id="squad"
      aria-labelledby="squad-title"
      className="relative border-t border-line py-24 sm:py-32"
    >
      <div className="site-container">
        <SectionHeading index="04" label="Skills" title="The squad" id="squad-title" />
        <p data-fade className="mt-6 max-w-2xl text-ink-soft">
          A team sheet of languages, frameworks, and tools.
        </p>

        <div className="squad-grid mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {skills.map((group, gi) => (
            <div key={group.group} data-fade className="card rounded-2xl p-5 sm:p-6">
              <p className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-accent-ink">
                {SQUAD_LINES[gi]}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{group.group}</h3>
              <ol className="mt-4">
                {group.items.map((item, ii) => {
                  const position = offsets[gi] + ii + 1;
                  const shirtNumber = item === "Python" ? 16 : position === 16 ? 1 : position;
                  const number = String(shirtNumber).padStart(2, "0");
                  return (
                    <li
                      key={item}
                      className="squad-row group relative flex items-center gap-3 border-b border-line py-2 last:border-b-0"
                    >
                      <span className="squad-badge" data-captain={number === "16" || undefined} aria-hidden>
                        {number}
                      </span>
                      <span className="min-w-0 flex-1 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1">
                        {item}
                      </span>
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
