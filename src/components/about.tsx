import { profile } from "@/content/profile";
import { SectionHeading } from "./section-heading";

const intro =
  "I'm a fourth-year Computer Science student at Carleton with an AI/ML concentration. I like the parts of software most people never see: transport layers, storage, and the infrastructure that keeps everything else running. I care about systems that behave the same way every time.";

const facts = [
  { label: "School", value: profile.education.school },
  { label: "Degree", value: profile.education.degree },
  { label: "Concentration", value: profile.education.concentration },
  { label: "GPA", value: profile.education.gpa },
  { label: "Standing", value: `${profile.education.standing} · Co-op` },
  { label: "Season", value: profile.education.period },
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
        <SectionHeading index="01" label="About" title="Off the ball" id="about-title" />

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

          <div className="flex flex-col gap-10 lg:col-span-4">
            <dl data-fade className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="mt-1 font-medium leading-snug">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <aside
              data-fade
              aria-label="Outside of code"
              className="group relative overflow-hidden rounded-2xl bg-band p-6 text-band-ink"
            >
              <div className="pitch-bg absolute inset-0 opacity-60 [--pitch-line:rgb(244_241_232/0.08)]" aria-hidden />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                  When the laptop closes
                </p>
                <p className="mt-3 text-lg leading-relaxed">
                  I&apos;m a huge soccer fan and a Madridista through and through. If Real Madrid
                  is playing, I&apos;m watching.
                </p>
                <p className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-gold transition-transform duration-300 group-hover:translate-x-1">
                  Hala Madrid.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
