"use client";

import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { useLocale } from "@/components/providers/LocaleProvider";

export function BrandLogo({ variant = "header", showName = true }: { variant?: "header" | "footer"; showName?: boolean }) {
  const { t } = useLocale();
  const isHeader = variant === "header";
  const iconSize = isHeader ? 44 : 48;
  return (
    <Link href="#" className="group flex items-center gap-3" aria-label={t.brand.name}>
      <span className={`relative shrink-0 ${isHeader ? "h-10 w-10 md:h-11 md:w-11" : "h-12 w-12"}`}>
        <LogoMark size={iconSize} className="h-full w-full drop-shadow-[0_0_12px_rgba(0,240,255,0.35)]" />
      </span>
      {showName && (
        <span className={`font-display leading-none ${isHeader ? "hidden sm:inline-flex sm:flex-col" : "inline-flex flex-col"}`}>
          <span className={`font-bold text-accent-soft ${isHeader ? "text-sm md:text-base" : "text-lg"}`}>Strong</span>
          <span className={`font-bold text-cyan ${isHeader ? "text-sm md:text-base" : "text-lg"}`} style={{ textShadow: "0 0 20px rgba(0,240,255,0.35)" }}>Web</span>
        </span>
      )}
    </Link>
  );
}
