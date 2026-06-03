"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale } from "@/components/providers/LocaleProvider";

function AnimatedStat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 4);
            setDisplay(value * eased);
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center md:text-left">
      <p className="font-display text-5xl font-bold text-cyan glow-text md:text-7xl">
        {Math.floor(display)}
        <span className="text-electric">{suffix}</span>
      </p>
      <p className="mt-2 font-mono text-xs tracking-widest text-accent-muted uppercase">{label}</p>
    </div>
  );
}

export function Stats() {
  const { t } = useLocale();

  return (
    <section className="section-pad border-y border-graphite-border bg-graphite/40">
      <div className="mx-auto max-w-7xl px-5 md:px-10 lg:px-16">
        <Reveal>
          <SectionLabel>{t.stats.label}</SectionLabel>
          <p className="font-display mt-4 text-3xl font-bold text-accent-soft md:text-5xl">{t.stats.title}</p>
        </Reveal>
        <div className="mt-16 grid grid-cols-2 gap-12 lg:grid-cols-4">
          {t.stats.items.map((stat) => (
            <AnimatedStat
              key={stat.label}
              value={parseFloat(stat.value.replace(/\s/g, "")) || 0}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
