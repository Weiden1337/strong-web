"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { useLocale } from "@/components/providers/LocaleProvider";

export function WhyWebsite() {
  const { t } = useLocale();
  const w = t.whyWebsite;

  return (
    <section className="section-pad relative mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{w.label}</SectionLabel>
        <h2 className="font-display mt-6 text-3xl font-bold text-accent-soft md:text-5xl">
          {w.title}{" "}
          <span className="glow-text text-cyan">{w.titleHighlight}</span>
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-accent-muted">{w.subtitle}</p>
      </Reveal>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {w.items.map((item, i) => (
          <motion.article
            key={item.title}
            className="glass-panel rounded-2xl p-6"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
          >
            <h3 className="font-display text-lg font-bold text-accent-soft">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-accent-muted">{item.desc}</p>
          </motion.article>
        ))}
      </div>

      <Reveal className="mt-12">
        <p className="inline-flex items-center gap-3 rounded-full border border-cyan/25 bg-cyan/5 px-6 py-3 font-mono text-xs tracking-widest text-cyan uppercase">
          <span className="h-2 w-2 animate-pulse rounded-full bg-cyan" aria-hidden />
          {w.badge}
        </p>
      </Reveal>
    </section>
  );
}
