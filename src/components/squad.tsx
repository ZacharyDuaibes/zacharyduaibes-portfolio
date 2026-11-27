import { skills } from "@/content/profile";
import { SectionHeading } from "./section-heading";

const positions = ["Attack", "Midfield", "Defence", "Keeper"];

const offsets = skills.map((_, gi) =>
  skills.slice(0, gi).reduce((sum, group) => sum + group.items.length, 0)
);

export function Squad() {
  return (
    <section
      id="squad"
      aria-labelledby="squad-title"
      className="relative border-t border-line px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading index="04" label="Skills" title="The squad" id="squad-title" />

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {skills.map((group, gi) => (
            <div key={group.group} data-fade className="bg-bg p-6 sm:p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent-ink">
                {positions[gi]}
              </p>
              <h3 className="mt-1 text-lg font-semibold">{group.group}</h3>
              <ol className="mt-5">
                {group.items.map((item, ii) => (
                  <li
                    key={item}
                    className="group flex items-baseline gap-4 border-b border-line py-2.5 last:border-b-0"
                  >
                    <span className="w-6 font-mono text-xs text-muted transition-colors duration-200 group-hover:text-accent-ink">
                      {String(offsets[gi] + ii + 1).padStart(2, "0")}
                    </span>
                    <span className="font-display text-2xl font-extrabold uppercase tracking-tight transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                      {item}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
