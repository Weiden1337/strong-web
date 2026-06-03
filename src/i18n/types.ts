export type Locale = "en" | "ru";

export type PricePackage = {
  id: string;
  title: string;
  price: string;
  suitable: string;
  details: string[];
  for: string[];
};

export type WebsitePackage = {
  id: string;
  name: string;
  subtitle: string;
  audience?: string;
  price: string;
  timeline: string;
  features: string[];
  highlighted?: boolean;
};

export type Dictionary = {
  meta: { title: string; description: string };
  a11y: { skip: string; mainNav: string };
  brand: { name: string; logoAlt: string };
  nav: {
    about: string;
    services: string;
    pricing: string;
    packages: string;
    automation: string;
    audience: string;
    stack: string;
    contact: string;
  };
  hero: {
    bootLabel: string;
    bootSteps: string[];
    eyebrow: string;
    headline: [string, string];
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  terminal: { title: string; lines: string[] };
  about: {
    label: string;
    title: string;
    subtitle: string;
    goal: string;
    cards: { tag: string; body: string }[];
  };
  services: {
    label: string;
    title: string;
    subtitle: string;
    items: { title: string; desc: string; metric: string }[];
  };
  pricing: {
    label: string;
    title: string;
    subtitle: string;
    includesTitle: string;
    suitableFor: string;
    includes: string[];
    packages: PricePackage[];
  };
  websitePackages: {
    label: string;
    title: string;
    subtitle: string;
    timelineLabel: string;
    items: WebsitePackage[];
  };
  whyWebsite: {
    label: string;
    title: string;
    titleHighlight: string;
    subtitle: string;
    items: { title: string; desc: string }[];
    badge: string;
  };
  automation: {
    label: string;
    title: string;
    subtitle: string;
    chartTitle: string;
    items: string[];
    layers: { name: string; level: number }[];
    caption: string;
  };
  extraServices: {
    label: string;
    title: string;
    subtitle: string;
    items: { title: string; price: string; note?: string }[];
  };
  support: {
    label: string;
    title: string;
    subtitle: string;
    plans: {
      title: string;
      subtitle?: string;
      price: string;
      features: string[];
    }[];
    strategyNote: string;
    promosTitle: string;
    promos: { text: string; badge?: string }[];
  };
  stats: {
    label: string;
    title: string;
    items: { value: string; suffix: string; label: string }[];
  };
  audience: {
    label: string;
    title: string;
    subtitle: string;
    industries: string[];
    badge: string;
  };
  stack: { label: string; title: string; subtitle: string };
  benefits: {
    label: string;
    title: string;
    items: string[];
    valuesTitle: string;
    values: string[];
  };
  cta: {
    eyebrow: string;
    title: string;
    titleHighlight: string;
    description: string;
    button: string;
    phone: string;
    whatsapp: string;
    instagram: string;
  };
  footer: {
    description: string;
    navigation: string;
    contacts: string;
    operational: string;
    copyright: string;
    tagline: string;
  };
  contacts: {
    phone: string;
    phoneHref: string;
    whatsappUrl: string;
    instagram: string;
  };
  lang: { en: string; ru: string };
};
