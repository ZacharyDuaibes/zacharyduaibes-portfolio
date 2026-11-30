type Props = {
  title: React.ReactNode;
  tone?: "default" | "band";
  id?: string;
};

export function SectionHeading({ title, tone = "default", id }: Props) {
  const heading = tone === "band" ? "" : "text-heading";
  return (
    <div data-fade className="flex flex-col gap-4">
      <h2
        id={id}
        className={`font-display text-[clamp(2.75rem,8vw,6.5rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.01em] ${heading}`}
      >
        {title}
      </h2>
    </div>
  );
}
