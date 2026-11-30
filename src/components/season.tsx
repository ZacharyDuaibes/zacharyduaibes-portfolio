import { experience } from "@/content/profile";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";

import { SoccerBall } from "./soccer-ball";

export function Season() {
  return (
    <section
      id="season"
      data-season
      data-band
      aria-labelledby="season-title"
      className="season relative overflow-hidden bg-band text-band-ink"
    >
      <div data-season-pin className="season-pin flex flex-col justify-center py-24 sm:py-32">
        <div className="site-container w-full">
          <SectionHeading
            tone="band"
            id="season-title"
            title={
              <>
                The season{" "}
                <span className="block text-[0.42em] leading-none tracking-[0.02em] text-gold">
                  2024 — Present
                </span>
              </>
            }
          />
        </div>

        <div className="season-track-frame relative mt-12 lg:mt-14">
          <ol data-season-track className="season-track">
            {experience.map((role) => {


              return (
                <li
                  key={role.id}
                  id={`role-${role.id}`}
                  data-season-card
                  data-stop
                  className="season-card"
                >
                  <div className="career-stop">
                    <span data-stop-node className="career-stop__node" />
                    <span className="career-stop__label">
                      {role.period}
                      {role.period.endsWith("Present") && <small className="live-badge ml-2"><span className="sr-only">Current</span></small>}
                    </span>
                  </div>
                  <article className="career-card card card--band group relative flex flex-col rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 hover:border-gold/70 sm:p-7">
                    <h3 className="mt-5 font-display text-[2.1rem] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
                      {role.org}
                    </h3>
                    <p className="mt-2 font-medium">
                      {role.title}
                      {role.team ? <span className="text-band-muted"> · {role.team}</span> : null}
                    </p>
                    <p className="mt-1 text-sm text-band-muted">{role.location}</p>

                    <ul className="mt-5 flex flex-col gap-3 text-[15px] leading-relaxed text-band-ink/90">
                      {role.points.slice(0,2).map((point) => (
                        <li key={point} className="relative pl-5">
                          <span className="absolute left-0 top-[0.62em] size-1.5 rounded-full bg-gold" aria-hidden />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="career-stack mt-auto flex flex-wrap items-center gap-2 pt-5">
                      {role.stack.slice(0,3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-band-line px-2.5 py-1 font-mono text-xs text-band-muted"
                        >
                          {tech}
                        </span>
                      ))}
                      {role.href ? (
                        <a
                          href={role.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-link underline-offset-4 hover:underline"
                        >
                          Live site
                          <ArrowUpRightIcon width={16} height={16} />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : null}
                    </div>
                  </article>
                </li>
              );
            })}
            <li data-path-ball className="career-ball" aria-hidden>
              <SoccerBall id="season" className="size-7" />
            </li>
          </ol>

          <div className="season-edge" aria-hidden />
        </div>
      </div>
    </section>
  );
}
