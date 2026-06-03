export function SectionHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <div>
      <h2 className="font-display text-4xl font-bold text-accent-soft md:text-6xl">{title}</h2>
      {subtitle && (
        <p className="mt-6 text-lg text-accent-muted md:text-xl">{subtitle}</p>
      )}
    </div>
  );
}
