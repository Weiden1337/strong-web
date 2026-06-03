"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";
import { gsap, registerGsap } from "@/lib/gsap";

export function About() {
  const { t } = useLocale();
  const ref = useRef<HTMLElement>(null);
  const a = t.about;

  useEffect(() => {
    registerGsap();
    const el = ref.current;
    if (!el) return;

    const cards = el.querySelectorAll("[data-about-card]");
    const ctx = gsap.context(() => {
      gsap.from(cards, {
        scrollTrigger: { trigger: el, start: "top 75%" },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="section-pad relative mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{a.label}</SectionLabel>
        <div className="mt-4">
          <SectionHeading title={a.title} subtitle={a.subtitle} />
        </div>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-accent-muted md:text-lg">{a.goal}</p>
      </Reveal>

      <div className="mt-16 grid gap-6 md:grid-cols-3">
        {a.cards.map((item) => (
          <article
            key={item.tag}
            data-about-card
            className="glass-panel group relative overflow-hidden rounded-xl p-8 transition-colors hover:border-cyan/25"
          >
            <span className="font-mono text-xs tracking-widest text-cyan/60">{item.tag}</span>
            <p className="mt-4 text-sm leading-relaxed text-accent-muted md:text-base">{item.body}</p>
            <div
              className="absolute -right-8 -bottom-8 h-32 w-32 rounded-full bg-cyan/5 opacity-0 blur-2xl transition-opacity group-hover:opacity-100"
              aria-hidden
            />
          </article>
        ))}
      </div>
    </section>
  );
}
