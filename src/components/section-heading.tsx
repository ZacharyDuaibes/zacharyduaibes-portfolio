type Props = {
  title: React.ReactNode;
  /** Plain-language name of the section, shown under the football title. */
  subtitle: string;
  tone?: "default" | "band";
  id?: string;
};

export function SectionHeading({ title, subtitle, tone = "default", id }: Props) {
  const muted = tone === "band" ? "text-band-muted" : "text-muted";
  const heading = tone === "band" ? "" : "text-heading";
  return (
    <div data-fade>
      <h2
        id={id}
        className={`font-display text-[clamp(2.75rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.01em] ${heading}`}
      >
        {title}
        <span className="sr-only">, </span>
        <span className={`mt-3 block font-sans text-base font-medium normal-case tracking-normal sm:text-lg ${muted}`}>
          {subtitle}
        </span>
      </h2>
    </div>
  );
}
