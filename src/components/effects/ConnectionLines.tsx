"use client";

import { motion } from "framer-motion";

const paths = [
  "M0 50 Q 50 20 100 50 T 200 50",
  "M0 80 Q 80 40 160 80 T 320 80",
  "M0 30 Q 60 60 120 30 T 240 30",
];

export function ConnectionLines() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00f0ff" stopOpacity="0" />
          <stop offset="50%" stopColor="#00f0ff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#0066ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          fill="none"
          stroke="url(#lineGrad)"
          strokeWidth="0.5"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 2.5,
            delay: i * 0.4,
            repeat: Infinity,
            repeatType: "reverse",
            repeatDelay: 1,
          }}
          style={{ transform: `translateY(${i * 30}%) scale(1.5)` }}
        />
      ))}
    </svg>
  );
}
