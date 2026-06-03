"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { useLocale } from "@/components/providers/LocaleProvider";
import { NAV_HREFS } from "@/lib/constants";

export function Header() {
  const { t } = useLocale();

  return (
    <header className="fixed top-0 right-0 left-0 z-40 glass-panel border-b border-graphite-border">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
        <BrandLogo variant="header" />
        <nav className="hidden items-center gap-6 lg:flex" aria-label={t.a11y.mainNav}>
          {NAV_HREFS.map(({ href, key }) => (
            <Link
              key={href}
              href={href}
              className="font-mono text-[10px] tracking-wider text-accent-muted uppercase transition-colors hover:text-cyan"
            >
              {t.nav[key]}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <Link
            href="#contact"
            className="rounded-full border border-cyan/30 px-4 py-2 font-mono text-[10px] tracking-wider text-cyan uppercase transition-colors hover:bg-cyan/10"
          >
            {t.nav.contact}
          </Link>
        </div>
      </div>
    </header>
  );
}
