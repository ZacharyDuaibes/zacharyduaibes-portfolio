import { profile } from "@/content/profile";
import { PlayerCard } from "./player-card";
import { SectionHeading } from "./section-heading";

const intro =
  "I'm a fourth-year Computer Science co-op student at Carleton with an AI/ML concentration. I like the parts of software most people never see: transport layers, storage, and the infrastructure that keeps everything else running. I care about systems that behave the same way every time.";

const facts = [
  { label: "GPA", value: profile.education.gpa },
  { label: "Graduating", value: profile.education.period.split("–")[1].trim() },
  { label: "Degree", value: "Honours BSc" },
];

export function About() {
  const words = intro.split(" ");
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative px-5 py-24 sm:px-8 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Off the ball" subtitle="About" id="about-title" />

        <div className="mt-12 grid gap-16 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <p
            data-scrub-text
            className="text-[clamp(1.6rem,3.6vw,3rem)] font-medium leading-[1.18] tracking-[-0.01em] lg:col-span-8"
          >
            {words.map((word, i) => (
              <span key={i} className="scrub-word">
                {word}
                {i < words.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          <div className="flex flex-col gap-8 lg:col-span-4">
            <div data-fade>
              <PlayerCard />
            </div>

            <dl data-fade className="grid grid-cols-3 gap-x-6 border-t border-line pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-medium leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <aside data-fade aria-label="Outside of code" className="card group relative rounded-2xl p-6">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">When the laptop closes</p>
              <p className="mt-3 text-lg leading-relaxed">
                I&apos;m a huge soccer fan and a Madridista through and through. If Real Madrid is playing,
                I&apos;m watching.
              </p>
              <p className="mt-4 w-fit font-display text-3xl font-extrabold uppercase tracking-tight text-heading underline decoration-gold decoration-4 underline-offset-[6px] transition-transform duration-300 group-hover:translate-x-1">
                Hala Madrid.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
