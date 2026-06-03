"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { FeatureCheckList } from "@/components/ui/FeatureCheckList";
import { GlowButton } from "@/components/ui/GlowButton";
import { OfferCard } from "@/components/ui/OfferCard";
import { PriceTag } from "@/components/ui/PriceTag";
import { IconWeb } from "@/components/ui/ServiceIcons";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CONTACTS } from "@/lib/constants";

export function Pricing() {
  const { t } = useLocale();
  const p = t.pricing;

  return (
    <section id="pricing" className="section-pad relative mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{p.label}</SectionLabel>
        <div className="mt-6">
          <SectionIntro icon={<IconWeb />} title={p.title} subtitle={p.subtitle} />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {p.packages.map((pkg, i) => (
          <OfferCard key={pkg.id} delay={i * 0.08}>
            <p className="font-mono text-[10px] tracking-widest text-cyan/60 uppercase">{pkg.suitable}</p>
            <h3 className="font-display mt-3 text-2xl font-bold text-accent-soft">{pkg.title}</h3>
            <div className="mt-4">
              <PriceTag price={pkg.price} />
            </div>
            <ul className="mt-6 space-y-2 text-sm text-accent-muted">
              {pkg.details.map((d) => (
                <li key={d} className="flex gap-2">
                  <span className="text-cyan">·</span>
                  {d}
                </li>
              ))}
            </ul>
            <p className="mt-6 font-mono text-[10px] tracking-wider text-accent-muted/80 uppercase">{p.suitableFor}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {pkg.for.map((tag) => (
                <span key={tag} className="rounded-full border border-graphite-border px-3 py-1 text-xs text-accent-muted">
                  {tag}
                </span>
              ))}
            </div>
          </OfferCard>
        ))}
      </div>

      <Reveal className="mt-16">
        <div className="glass-panel rounded-2xl p-8 md:p-10">
          <h3 className="font-display text-xl font-bold text-accent-soft md:text-2xl">{p.includesTitle}</h3>
          <FeatureCheckList items={p.includes} className="mt-8 grid gap-x-8 md:grid-cols-2" />
          <div className="mt-10">
            <GlowButton href={CONTACTS.whatsappUrl} external>
              {t.hero.ctaPrimary}
            </GlowButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
