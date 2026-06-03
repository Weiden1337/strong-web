export function GridOverlay({ className = "" }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 grid-bg opacity-60 ${className}`}
      aria-hidden
    />
  );
}
