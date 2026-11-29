interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export const SectionHeading = ({ eyebrow, title, subtitle }: SectionHeadingProps) => {
  return (
    <div className="mb-12 max-w-2xl">
      {eyebrow && (
        <span className="mono-label mb-3 inline-block rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[11px] font-semibold text-[var(--accent)]">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
};
