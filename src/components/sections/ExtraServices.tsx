"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { OfferCard } from "@/components/ui/OfferCard";
import { PriceTag } from "@/components/ui/PriceTag";
import { IconRepair } from "@/components/ui/ServiceIcons";
import { useLocale } from "@/components/providers/LocaleProvider";

export function ExtraServices() {
  const { t } = useLocale();
  const e = t.extraServices;

  return (
    <section id="repair" className="section-pad relative mx-auto max-w-7xl border-t border-graphite-border/60">
      <Reveal>
        <SectionLabel>{e.label}</SectionLabel>
        <div className="mt-6">
          <SectionIntro icon={<IconRepair />} title={e.title} subtitle={e.subtitle} />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {e.items.map((item, i) => (
          <OfferCard key={item.title} delay={i * 0.06} className="!p-6">
            <h3 className="font-display text-lg font-bold text-accent-soft">{item.title}</h3>
            <div className="mt-4">
              <PriceTag price={item.price} size="md" />
            </div>
            {item.note && (
              <p className="mt-3 font-mono text-[10px] text-cyan/70">{item.note}</p>
            )}
          </OfferCard>
        ))}
      </div>
    </section>
  );
}
