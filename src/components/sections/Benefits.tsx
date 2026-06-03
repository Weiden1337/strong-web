"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";

export function Benefits() {
  const { t } = useLocale();
  const b = t.benefits;

  return (
    <section className="section-pad relative mx-auto max-w-7xl border-t border-graphite-border/60">
      <Reveal>
        <SectionLabel>{b.label}</SectionLabel>
        <div className="mt-4">
          <SectionHeading title={b.title} />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {b.items.map((item) => (
          <div
            key={item}
            className="glass-panel flex items-center gap-3 rounded-xl px-5 py-4"
          >
            <span className="font-mono text-cyan">✓</span>
            <span className="text-sm text-accent-soft md:text-base">{item}</span>
          </div>
        ))}
      </div>

      <Reveal className="mt-16">
        <h3 className="font-display text-xl font-bold text-accent-soft">{b.valuesTitle}</h3>
        <div className="mt-6 flex flex-wrap gap-3">
          {b.values.map((v) => (
            <span
              key={v}
              className="rounded-full border border-violet-glow/30 bg-violet-glow/5 px-4 py-2 font-mono text-xs text-accent-muted"
            >
              {v}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
