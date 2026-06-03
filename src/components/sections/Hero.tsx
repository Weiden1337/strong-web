"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GlowButton } from "@/components/ui/GlowButton";
import { TerminalBlock } from "@/components/ui/TerminalBlock";
import { GridOverlay } from "@/components/effects/GridOverlay";
import { ParticleField } from "@/components/effects/ParticleField";
import { ConnectionLines } from "@/components/effects/ConnectionLines";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CONTACTS } from "@/lib/constants";

const NetworkScene = dynamic(
  () => import("@/components/three/NetworkScene").then((m) => m.NetworkScene),
  { ssr: false },
);

export function Hero() {
  const { t } = useLocale();
  const [bootIndex, setBootIndex] = useState(0);
  const [bootDone, setBootDone] = useState(false);
  const bootSteps = t.hero.bootSteps;

  useEffect(() => {
    if (bootIndex >= bootSteps.length) {
      const timer = setTimeout(() => setBootDone(true), 400);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setBootIndex((i) => i + 1), 550);
    return () => clearTimeout(timer);
  }, [bootIndex, bootSteps.length]);

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden pt-24" aria-label="Hero">
      <div className="absolute inset-0 bg-gradient-to-b from-void via-graphite/50 to-void" />
      <NetworkScene className="opacity-70" />
      <GridOverlay />
      <ParticleField density={0.00006} />
      <ConnectionLines />

      <div
        className="pointer-events-none absolute top-1/3 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0, 102, 255, 0.25), rgba(107, 33, 168, 0.15), transparent 70%)",
        }}
        aria-hidden
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 md:px-10">
        {!bootDone && (
          <motion.div className="mb-8 font-mono text-sm text-cyan/80" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <span className="text-accent-muted">{t.hero.bootLabel} </span>
            {bootSteps.slice(0, bootIndex).map((step, i) => (
              <span key={step}>
                [{step}]{i < bootIndex - 1 ? " → " : ""}
              </span>
            ))}
            {bootIndex < bootSteps.length && (
              <motion.span animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 0.6 }}>
                _
              </motion.span>
            )}
          </motion.div>
        )}

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: bootDone ? 1 : 0.3 }} transition={{ duration: 0.8 }}>
          <p className="font-mono text-xs tracking-[0.4em] text-cyan/70 uppercase md:text-sm">{t.hero.eyebrow}</p>

          <h1 className="font-display mt-6 text-[clamp(3rem,12vw,8rem)] leading-[0.92] font-bold tracking-tight">
            {t.hero.headline.map((word, i) => (
              <motion.span
                key={word}
                className={`mr-[0.15em] inline-block ${i === 1 ? "glow-text text-cyan" : "text-accent-soft"}`}
                initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
                animate={bootDone ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
                transition={{ delay: 0.15 + i * 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="mt-8 max-w-2xl text-lg leading-relaxed text-accent-muted md:text-xl"
            initial={{ opacity: 0, y: 24 }}
            animate={bootDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            className="mt-12 flex flex-wrap items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={bootDone ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.8 }}
          >
            <GlowButton href={CONTACTS.whatsappUrl} external>
              {t.hero.ctaPrimary}
            </GlowButton>
            <GlowButton href="#pricing" variant="ghost">
              {t.hero.ctaSecondary}
            </GlowButton>
          </motion.div>
        </motion.div>

        <motion.div
          className="mt-16 max-w-xl lg:absolute lg:right-10 lg:bottom-24 lg:mt-0"
          initial={{ opacity: 0, x: 40 }}
          animate={bootDone ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 1, duration: 1 }}
        >
          <TerminalBlock />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        aria-hidden
      >
        <div className="flex h-12 w-6 items-start justify-center rounded-full border border-cyan/30 p-2">
          <div className="h-2 w-0.5 rounded-full bg-cyan" />
        </div>
      </motion.div>
    </section>
  );
}
