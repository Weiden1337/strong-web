"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function OfferCard({ children, highlighted = false, className = "", delay = 0 }: { children: ReactNode; highlighted?: boolean; className?: string; delay?: number }) {
  return (
    <motion.article
      className={`offer-card group relative overflow-hidden rounded-2xl p-6 md:p-8 ${className} ${highlighted ? "glow-border" : ""}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay, duration: 0.65 }}
      whileHover={{ y: -4 }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/70 to-transparent" aria-hidden />
      <div className="relative">{children}</div>
    </motion.article>
  );
}
