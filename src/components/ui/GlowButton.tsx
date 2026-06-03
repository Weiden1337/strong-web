"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type GlowButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
};

export function GlowButton({
  href,
  children,
  variant = "primary",
  external,
}: GlowButtonProps) {
  const isPrimary = variant === "primary";
  const isExternal =
    external ?? (href.startsWith("http") || href.startsWith("tel:"));
  const className = `group relative inline-flex items-center justify-center overflow-hidden rounded-full px-8 py-4 text-sm font-medium tracking-widest uppercase transition-colors ${
    isPrimary
      ? "bg-cyan/10 text-cyan"
      : "border border-graphite-border text-accent-soft hover:border-cyan/30"
  }`;

  const inner = (
    <>
      {isPrimary && (
        <span
          className="absolute inset-0 rounded-full opacity-0 transition-opacity group-hover:opacity-100"
          style={{ boxShadow: "0 0 40px rgba(0, 240, 255, 0.35)" }}
        />
      )}
      <span className="relative z-10">{children}</span>
      {isPrimary && (
        <span className="absolute inset-0 rounded-full border border-cyan/40" />
      )}
    </>
  );

  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      {isExternal ? (
        <a
          href={href}
          className={className}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {inner}
        </a>
      ) : (
        <Link href={href} className={className}>
          {inner}
        </Link>
      )}
    </motion.div>
  );
}
