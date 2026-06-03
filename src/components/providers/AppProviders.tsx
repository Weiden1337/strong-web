"use client";

import { GsapProvider } from "@/components/providers/GsapProvider";
import { LocaleProvider } from "@/components/providers/LocaleProvider";
import { MouseGlow } from "@/components/effects/MouseGlow";
import { SkipLink } from "@/components/ui/SkipLink";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <LocaleProvider>
      <GsapProvider>
        <div className="noise-overlay" aria-hidden />
        <MouseGlow />
        <SkipLink />
        {children}
      </GsapProvider>
    </LocaleProvider>
  );
}
