"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { FeatureCheckList } from "@/components/ui/FeatureCheckList";
import { OfferCard } from "@/components/ui/OfferCard";
import { PriceTag } from "@/components/ui/PriceTag";
import { IconPackage } from "@/components/ui/ServiceIcons";
import { useLocale } from "@/components/providers/LocaleProvider";

export function WebsitePackages() {
  const { t } = useLocale();
  const w = t.websitePackages;

  return (
    <section id="packages" className="section-pad relative mx-auto max-w-7xl border-t border-graphite-border/60">
      <Reveal>
        <SectionLabel>{w.label}</SectionLabel>
        <div className="mt-6">
          <SectionIntro icon={<IconPackage />} title={w.title} subtitle={w.subtitle} />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        {w.items.map((pkg, i) => (
          <OfferCard key={pkg.id} highlighted={pkg.highlighted} delay={i * 0.1}>
            {pkg.highlighted && (
              <span className="mb-4 inline-block rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 font-mono text-[10px] tracking-widest text-cyan uppercase">
                PRO
              </span>
            )}
            <h3 className="font-display text-2xl font-bold text-accent-soft">{pkg.name}</h3>
            <p className="mt-2 text-sm text-accent-muted">{pkg.subtitle}</p>
            {pkg.audience && <p className="mt-3 text-xs leading-relaxed text-cyan/70">{pkg.audience}</p>}
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
              <PriceTag price={pkg.price} size="md" />
              <div className="text-right">
                <p className="font-mono text-[10px] tracking-wider text-accent-muted/70 uppercase">{w.timelineLabel}</p>
                <p className="font-mono text-sm text-cyan">{pkg.timeline}</p>
              </div>
            </div>
            <FeatureCheckList items={pkg.features} className="mt-8" />
          </OfferCard>
        ))}
      </div>
    </section>
  );
}
