"use client";

import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLocale } from "@/components/providers/LocaleProvider";
import { SERVICE_IDS } from "@/lib/constants";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Services() {
  const { t } = useLocale();
  const s = t.services;

  return (
    <section id="services" className="section-pad relative mx-auto max-w-7xl">
      <div className="pointer-events-none absolute inset-0 opacity-30" aria-hidden>
        <svg className="h-full w-full" preserveAspectRatio="none">
          <line x1="10%" y1="0" x2="90%" y2="100%" stroke="rgba(0,240,255,0.06)" strokeWidth="1" />
        </svg>
      </div>

      <Reveal>
        <SectionLabel>{s.label}</SectionLabel>
        <div className="mt-4">
          <SectionHeading title={s.title} subtitle={s.subtitle} />
        </div>
      </Reveal>

      <motion.div
        className="mt-16 grid gap-5 md:grid-cols-2"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-60px" }}
      >
        {s.items.map((service, idx) => (
          <motion.article
            key={service.title}
            variants={item}
            className="glass-panel group relative overflow-hidden rounded-2xl p-8 md:p-10"
            whileHover={{ y: -4 }}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-4xl font-light text-cyan/20">{SERVICE_IDS[idx] ?? "0"}</span>
              <span className="rounded-full border border-cyan/20 px-3 py-1 font-mono text-[10px] tracking-wider text-cyan/80 uppercase">
                {service.metric}
              </span>
            </div>
            <h3 className="font-display mt-6 text-2xl font-bold text-accent-soft md:text-3xl">{service.title}</h3>
            <p className="mt-4 text-sm leading-relaxed text-accent-muted md:text-base">{service.desc}</p>
            <div
              className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-cyan to-electric transition-all duration-500 group-hover:w-full"
              aria-hidden
            />
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
