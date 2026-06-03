import type { ReactNode } from "react";

export function SectionIntro({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle?: string }) {
  return (
    <div className="flex items-start gap-5">
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/5 text-cyan shadow-[0_0_30px_rgba(0,240,255,0.12)]">{icon}</div>
      <div>
        <h2 className="font-display text-3xl font-bold text-accent-soft md:text-4xl lg:text-5xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-xl text-base text-accent-muted md:text-lg">{subtitle}</p>}
      </div>
    </div>
  );
}
