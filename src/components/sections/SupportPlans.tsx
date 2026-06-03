"use client";

import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { FeatureCheckList } from "@/components/ui/FeatureCheckList";
import { OfferCard } from "@/components/ui/OfferCard";
import { PriceTag } from "@/components/ui/PriceTag";
import { IconSupport } from "@/components/ui/ServiceIcons";
import { useLocale } from "@/components/providers/LocaleProvider";

export function SupportPlans() {
  const { t } = useLocale();
  const s = t.support;

  return (
    <section id="support" className="section-pad relative mx-auto max-w-7xl">
      <Reveal>
        <SectionLabel>{s.label}</SectionLabel>
        <div className="mt-6">
          <SectionIntro icon={<IconSupport />} title={s.title} subtitle={s.subtitle} />
        </div>
      </Reveal>

      <div className="mt-14 grid gap-8 lg:grid-cols-2">
        {s.plans.map((plan, i) => (
          <OfferCard key={plan.title} highlighted={i === 1} delay={i * 0.1}>
            <h3 className="font-display text-2xl font-bold text-accent-soft">{plan.title}</h3>
            {plan.subtitle && <p className="mt-2 text-sm text-accent-muted">{plan.subtitle}</p>}
            <div className="mt-6">
              <PriceTag price={plan.price} size="md" />
            </div>
            <FeatureCheckList items={plan.features} className="mt-8" />
          </OfferCard>
        ))}
      </div>

      <Reveal className="mt-10">
        <p className="text-center text-sm text-accent-muted md:text-base">{s.strategyNote}</p>
      </Reveal>

      <Reveal className="mt-14">
        <h3 className="font-display text-center text-2xl font-bold text-accent-soft">{s.promosTitle}</h3>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {s.promos.map((promo, i) => (
            <div key={promo.text} className="promo-highlight rounded-2xl p-6 text-center">
              {promo.badge && (
                <span className="mb-3 inline-block rounded-full bg-cyan/15 px-3 py-1 font-mono text-xs font-bold text-cyan">
                  {promo.badge}
                </span>
              )}
              <p className="font-display text-lg font-semibold text-accent-soft">{promo.text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
