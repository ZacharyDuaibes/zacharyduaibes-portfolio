type Props = {
  index: React.ReactNode;
  label: string;
  title: React.ReactNode;
  tone?: "default" | "band";
  id?: string;
};

export function SectionHeading({ index, label, title, tone = "default", id }: Props) {
  const muted = tone === "band" ? "text-band-muted" : "text-muted";
  const accent = tone === "band" ? "text-gold" : "text-accent-ink";
  const heading = tone === "band" ? "" : "text-heading";
  return (
    <div data-fade className="flex flex-col gap-4">
      <p className={`flex items-center gap-3 font-mono text-xs uppercase tracking-[0.24em] ${muted}`}>
        <span className={`font-display text-2xl font-extrabold leading-none tracking-normal ${accent}`}>
          {index}
        </span>
        <span className="h-px w-8 bg-current opacity-50" aria-hidden />
        {label}
      </p>
      <h2
        id={id}
        className={`font-display text-[clamp(2.75rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.01em] ${heading}`}
      >
        {title}
      </h2>
    </div>
  );
}
