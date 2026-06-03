"use client";

import { useLocale } from "@/components/providers/LocaleProvider";
import type { Locale } from "@/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLocale();
  const options: Locale[] = ["en", "ru"];
  return (
    <div className="flex rounded-full border border-graphite-border p-0.5 font-mono text-[10px]" role="group" aria-label="Language">
      {options.map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          className={`rounded-full px-2.5 py-1 ${locale === code ? "bg-cyan/15 text-cyan" : "text-accent-muted hover:text-accent-soft"}`}
          aria-pressed={locale === code}
        >
          {t.lang[code]}
        </button>
      ))}
    </div>
  );
}
