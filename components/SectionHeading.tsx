export default function SectionHeading({
  num,
  title,
  subtitle,
}: {
  num: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="mb-10 md:mb-12">
      <div className="flex items-baseline gap-4 pb-4 border-b border-line">
        <span className="font-mono text-[12px] tracking-[0.08em] text-accent">
          {num}
        </span>
        <h2 className="font-serif text-[2rem] md:text-[2.4rem] leading-none tracking-tight text-ink">
          {title}
        </h2>
        {subtitle && (
          <span className="hidden sm:inline ml-auto text-[13px] text-ink-faint">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
