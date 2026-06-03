"use client";

import { motion } from "framer-motion";
import { useLocale } from "@/components/providers/LocaleProvider";

export function TerminalBlock() {
  const { t } = useLocale();

  return (
    <div className="glass-panel scan-line relative overflow-hidden rounded-lg p-5 font-mono text-xs md:p-6 md:text-sm">
      <div className="mb-3 flex items-center gap-2 border-b border-graphite-border pb-3">
        <span className="h-2 w-2 rounded-full bg-cyan/80" />
        <span className="h-2 w-2 rounded-full bg-electric/60" />
        <span className="h-2 w-2 rounded-full bg-violet-glow/50" />
        <span className="ml-2 text-accent-muted">{t.terminal.title}</span>
      </div>
      <div className="space-y-1.5 text-cyan/90">
        {t.terminal.lines.map((line, i) => (
          <motion.p
            key={line}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.35 }}
          >
            {line}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
