"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";
import { LAYER_COLORS } from "@/lib/constants";
import { gsap, registerGsap } from "@/lib/gsap";

export function Automation() {
  const { t } = useLocale();
  const a = t.automation;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    const chart = el.querySelector("[data-automation-chart]");
    const bars = el.querySelectorAll("[data-bar-fill]");
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bars,
        { width: "0%" },
        {
          width: (i, target) => `${target.getAttribute("data-width")}%`,
          stagger: 0.12,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: chart,
            start: "top 80%",
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [a.layers]);

  return (
    <section id="automation" ref={ref} className="section-pad relative mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{a.label}</SectionLabel>
        <div className="mt-4">
          <SectionHeading title={a.title} subtitle={a.subtitle} />
        </div>
      </Reveal>

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
        <ul className="space-y-4">
          {a.items.map((item, i) => (
            <li
              key={item}
              className="flex items-center gap-4 font-mono text-sm text-accent-muted"
            >
              <span
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan/20 text-xs text-cyan"
                style={{ boxShadow: `0 0 20px ${LAYER_COLORS[i % LAYER_COLORS.length]}33` }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {item}
            </li>
          ))}
        </ul>

        <div data-automation-chart className="glass-panel glow-border rounded-2xl p-8">
          <p className="font-mono text-xs tracking-widest text-cyan/70 uppercase">{a.chartTitle}</p>
          <div className="mt-8 space-y-5">
            {a.layers.map((layer, i) => (
              <div key={layer.name}>
                <div className="mb-2 flex justify-between font-mono text-xs">
                  <span className="text-accent-muted">{layer.name}</span>
                  <span className="text-cyan">{layer.level}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-graphite-border">
                  <div
                    data-bar-fill
                    data-width={layer.level}
                    className="h-full rounded-full"
                    style={{
                      width: "0%",
                      background: `linear-gradient(90deg, ${LAYER_COLORS[i % LAYER_COLORS.length]}, transparent)`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center font-mono text-[10px] tracking-[0.3em] text-cyan/50">{a.caption}</p>
        </div>
      </div>
    </section>
  );
}
