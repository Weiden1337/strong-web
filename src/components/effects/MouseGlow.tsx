"use client";

import { useMousePosition } from "@/hooks/useMousePosition";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function MouseGlow() {
  const { x, y } = useMousePosition();
  const reduced = usePrefersReducedMotion();
  if (reduced) return null;
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[5]"
      aria-hidden
      style={{
        background: `radial-gradient(600px circle at ${x}px ${y}px, rgba(0, 102, 255, 0.08), transparent 55%)`,
      }}
    />
  );
}
