export function FeatureCheckList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`space-y-2.5 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm text-accent-muted">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-cyan/30 bg-cyan/10 font-mono text-[10px] text-cyan">✓</span>
          {item}
        </li>
      ))}
    </ul>
  );
}
