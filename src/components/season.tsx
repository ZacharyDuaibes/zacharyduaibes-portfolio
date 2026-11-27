import { experience } from "@/content/profile";
import { ArrowUpRightIcon } from "./icons";
import { SectionHeading } from "./section-heading";
import { MiniKit } from "./shirt";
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
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <SectionHeading
            tone="band"
            index="02"
            label="Experience"
            id="season-title"
            title={
              <>
                The season{" "}
                <span className="block text-[0.42em] leading-none tracking-[0.02em] text-gold">
                  2024 — Present · {experience.length} matchdays
                </span>
              </>
            }
          />
        </div>

        <ol data-season-track className="season-track mt-12 lg:mt-14">
          {experience.map((role, i) => {
            const matchday = String(i + 1).padStart(2, "0");
            const current = role.period.includes("Present");
            return (
              <li
                key={role.id}
                id={`role-${role.id}`}
                data-season-card
                data-stop
                data-commentary={role.commentary}
                className="season-card"
              >
                <div className="career-stop" aria-hidden>
                  <span data-stop-node className="career-stop__node" />
                  <span className="career-stop__label">
                    {role.period.split(" – ")[0]}
                    <span className="text-band-muted/70"> · {role.org}</span>
                  </span>
                </div>
                <p className="season-commentary mb-3 text-sm italic leading-snug text-band-muted">
                  <span className="not-italic font-mono text-xs uppercase tracking-[0.14em] text-gold">Commentary · </span>
                  {role.commentary}
                </p>
                <article className="career-card card card--band group relative flex flex-col rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 hover:border-gold/70 sm:p-7">
                  <header className="flex items-start justify-between gap-4">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-band-muted">
                      Matchday {matchday}
                      <span className="mt-1 flex items-center gap-2 text-gold">
                        {role.period}
                        {current ? (
                          <span className="live-dot size-1.5 rounded-full bg-rm-red" role="img" aria-label="Current role" />
                        ) : null}
                      </span>
                    </p>
                    <MiniKit
                      kit="home"
                      number={matchday}
                      className="size-14 shrink-0 drop-shadow-[0_6px_10px_rgb(0_0_0/0.35)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-6"
                    />
                  </header>

                  <h3 className="mt-5 font-display text-[2.1rem] font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl">
                    {role.org}
                  </h3>
                  <p className="mt-2 font-medium">
                    {role.title}
                    {role.team ? <span className="text-band-muted"> · {role.team}</span> : null}
                  </p>
                  <p className="mt-1 text-sm text-band-muted">{role.location}</p>

                  <ul className="mt-5 flex flex-col gap-3 text-[15px] leading-relaxed text-band-ink/90">
                    {role.points.map((point) => (
                      <li key={point} className="relative pl-5">
                        <span className="absolute left-0 top-[0.62em] size-1.5 rounded-full bg-gold" aria-hidden />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    {role.stack.map((tech) => (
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
                        className="ml-auto inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-gold underline-offset-4 hover:underline"
                      >
                        Live site
                        <ArrowUpRightIcon width={16} height={16} />
                        <span className="sr-only">(opens {role.org} in a new tab)</span>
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

        {/* Live commentary: only in the pinned horizontal mode (the cards carry it inline otherwise). */}
        <div className="season-caption mx-auto mt-6 w-full max-w-7xl px-8" aria-hidden>
          <div className="flex items-center gap-3 text-band-ink">
            <span className="live-dot size-2 shrink-0 rounded-full bg-rm-red" />
            <span className="shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-gold">Commentary</span>
            <p data-commentary className="truncate text-base">
              {experience[0].commentary}
            </p>
          </div>
          <div className="relative mt-3 h-px bg-band-line">
            <div data-season-progress className="absolute inset-y-0 left-0 w-full origin-left scale-x-0 bg-gold" />
          </div>
        </div>
      </div>
    </section>
  );
}
