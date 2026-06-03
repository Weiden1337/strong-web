export function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs tracking-[0.35em] text-cyan/70 uppercase">
      {children}
    </p>
  );
}
