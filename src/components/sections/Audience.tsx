"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";

export function Audience() {
  const { t } = useLocale();
  const a = t.audience;

  return (
    <section id="audience" className="section-pad relative mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{a.label}</SectionLabel>
        <div className="mt-4">
          <SectionHeading title={a.title} subtitle={a.subtitle} />
        </div>
      </Reveal>

      <div className="mt-14 flex flex-wrap justify-center gap-3">
        {a.industries.map((industry, i) => (
          <motion.span
            key={industry}
            className="glass-panel rounded-full px-5 py-2.5 font-mono text-xs text-accent-muted transition-colors hover:border-cyan/30 hover:text-cyan md:text-sm"
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.04, duration: 0.45 }}
            whileHover={{ scale: 1.04 }}
          >
            {industry}
          </motion.span>
        ))}
      </div>

      <Reveal className="mt-12 text-center">
        <p className="font-mono text-xs tracking-[0.35em] text-cyan/60 uppercase">{a.badge}</p>
      </Reveal>
    </section>
  );
}
