"use client";

import { useLocale } from "@/components/providers/LocaleProvider";

export function SkipLink() {
  const { t } = useLocale();
  return (
    <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:m-4 focus:rounded-lg focus:bg-cyan focus:px-4 focus:py-2 focus:text-void">
      {t.a11y.skip}
    </a>
  );
}
