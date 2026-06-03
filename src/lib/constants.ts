export const TECH_STACK = [
  "Java",
  "Spring Boot",
  "PostgreSQL",
  "Docker",
  "React",
  "Next.js",
  "REST API",
  "HTML/CSS/JS",
] as const;

export const SERVICE_IDS = ["01", "02", "03", "04", "05"] as const;

export const LAYER_COLORS = [
  "#00f0ff",
  "#0066ff",
  "#8b5cf6",
  "#00f0ff",
  "#0066ff",
] as const;

export const NAV_HREFS = [
  { href: "#about", key: "about" as const },
  { href: "#services", key: "services" as const },
  { href: "#pricing", key: "pricing" as const },
  { href: "#packages", key: "packages" as const },
  { href: "#audience", key: "audience" as const },
  { href: "#stack", key: "stack" as const },
] as const;

export const CONTACTS = {
  phone: "+7 747 750 35 20",
  phoneHref: "tel:+77477503520",
  whatsappUrl: "https://wa.me/77477503520",
  instagram: "Strong Web",
} as const;
