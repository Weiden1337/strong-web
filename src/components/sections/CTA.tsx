"use client";

import { Reveal } from "@/components/ui/Reveal";
import { GlowButton } from "@/components/ui/GlowButton";
import { useLocale } from "@/components/providers/LocaleProvider";
import { CONTACTS } from "@/lib/constants";

export function CTA() {
  const { t } = useLocale();
  const c = t.cta;

  return (
    <section id="contact" className="section-pad relative mx-auto max-w-7xl overflow-hidden">
      <div
        className="absolute inset-0 mx-5 rounded-3xl md:mx-10"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,102,255,0.12) 0%, rgba(107,33,168,0.08) 50%, rgba(0,240,255,0.06) 100%)",
        }}
        aria-hidden
      />
      <div className="glass-panel glow-border relative overflow-hidden rounded-3xl px-8 py-20 text-center md:px-16 md:py-28">
        <div className="scan-line pointer-events-none absolute inset-0" aria-hidden />
        <Reveal>
          <p className="font-mono text-xs tracking-[0.4em] text-cyan/70 uppercase">{c.eyebrow}</p>
          <h2 className="font-display mt-6 text-4xl font-bold tracking-tight text-accent-soft md:text-6xl lg:text-7xl">
            {c.title}{" "}
            <span className="glow-text text-cyan">{c.titleHighlight}</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-accent-muted md:text-lg">{c.description}</p>
          <div className="mt-12 flex flex-col items-center gap-4">
            <GlowButton href={CONTACTS.whatsappUrl} external>
              {c.button}
            </GlowButton>
            <p className="font-mono text-sm text-accent-muted">
              <a href={CONTACTS.phoneHref} className="hover:text-cyan">
                {c.phone}
              </a>
              {" · "}
              {c.whatsapp}
              {" · "}
              {c.instagram}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
