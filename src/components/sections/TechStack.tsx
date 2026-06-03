"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TECH_STACK } from "@/lib/constants";
import { useLocale } from "@/components/providers/LocaleProvider";

export function TechStack() {
  const { t } = useLocale();
  const s = t.stack;

  return (
    <section id="stack" className="section-pad mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{s.label}</SectionLabel>
        <div className="mt-4">
          <SectionHeading title={s.title} subtitle={s.subtitle} />
        </div>
      </Reveal>

      <div className="mt-16 flex flex-wrap justify-center gap-3 md:gap-4">
        {TECH_STACK.map((tech, i) => (
          <motion.span
            key={tech}
            className="glass-panel rounded-full px-6 py-3 font-mono text-sm text-accent-muted transition-colors hover:border-cyan/30 hover:text-cyan"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(0,240,255,0.15)" }}
          >
            {tech}
          </motion.span>
        ))}
      </div>

      <div className="mt-20 overflow-hidden rounded-xl border border-graphite-border">
        <div className="animate-marquee flex gap-8 py-4 font-mono text-xs whitespace-nowrap text-cyan/40">
          {[0, 1].map((dup) => (
            <span key={dup} className="flex shrink-0 gap-8">
              {TECH_STACK.map((tech) => (
                <span key={`${dup}-${tech}`}>[ {tech} ]</span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
