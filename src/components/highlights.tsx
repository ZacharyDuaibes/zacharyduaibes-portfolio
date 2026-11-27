import { HighlightsBoard } from "./highlights-board";
import { SectionHeading } from "./section-heading";

export function Highlights() {
  return (
    <section id="highlights" data-highlights aria-labelledby="highlights-title" className="highlights relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading title="Highlights" subtitle="Projects" id="highlights-title" />
        <HighlightsBoard />
      </div>
    </section>
  );
}
