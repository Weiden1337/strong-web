"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CONTACTS, NAV_HREFS } from "@/lib/constants";

export function Footer() {
  const { t } = useLocale();

  return (
    <footer className="border-t border-graphite-border bg-graphite section-pad">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-3">
        <div>
          <BrandLogo variant="footer" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-accent-muted">{t.footer.description}</p>
          <p className="mt-4 font-mono text-xs text-cyan/70">{t.footer.operational}</p>
        </div>
        <div>
          <p className="font-mono text-xs tracking-widest text-cyan/60 uppercase">{t.footer.navigation}</p>
          <ul className="mt-4 space-y-2">
            {NAV_HREFS.map(({ href, key }) => (
              <li key={href}>
                <Link href={href} className="text-sm text-accent-muted hover:text-cyan">
                  {t.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs tracking-widest text-cyan/60 uppercase">{t.footer.contacts}</p>
          <ul className="mt-4 space-y-2 text-sm text-accent-muted">
            <li>
              <a href={CONTACTS.phoneHref} className="hover:text-cyan">
                {t.contacts.phone}
              </a>
            </li>
            <li>
              <a href={CONTACTS.whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-cyan">
                WhatsApp
              </a>
            </li>
            <li>{t.contacts.instagram}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-16 max-w-7xl border-t border-graphite-border pt-8 text-center">
        <p className="font-mono text-xs text-accent-muted/60">
          © {new Date().getFullYear()} Strong Web — {t.footer.copyright}
        </p>
        <p className="mt-2 text-xs text-cyan/50">{t.footer.tagline}</p>
      </div>
    </footer>
  );
}
