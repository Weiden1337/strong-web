export const BRAND = {
  void: "#030508",
  graphite: "#0a0e14",
  border: "#1a2332",
  electric: "#0066ff",
  cyan: "#00f0ff",
  violet: "#8b5cf6",
  soft: "#e8eef4",
  muted: "#8b9cb3",
  phone: "+7 747 750 35 20",
  whatsapp: "wa.me/77477503520",
};

export function baseStyles() {
  return `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: "Segoe UI", system-ui, sans-serif;
      background: ${BRAND.void};
      color: ${BRAND.soft};
      -webkit-font-smoothing: antialiased;
    }
    .bg {
      position: relative;
      overflow: hidden;
      background:
        radial-gradient(circle at 20% 10%, rgba(0,102,255,0.18), transparent 40%),
        radial-gradient(circle at 80% 90%, rgba(139,92,246,0.14), transparent 42%),
        ${BRAND.void};
    }
    .bg::before {
      content: "";
      position: absolute;
      inset: 0;
      background-image:
        linear-gradient(rgba(0,240,255,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,240,255,0.04) 1px, transparent 1px);
      background-size: 48px 48px;
      pointer-events: none;
    }
    .pill {
      display: inline-block;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid rgba(0,240,255,0.25);
      background: rgba(10,14,20,0.7);
      color: ${BRAND.cyan};
      font-size: 13px;
      letter-spacing: 0.18em;
      text-transform: uppercase;
    }
    .logo-row {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .logo-row img {
      width: 52px;
      height: 52px;
      object-fit: contain;
    }
    .logo-name {
      font-size: 28px;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .logo-name span { color: ${BRAND.cyan}; }
    .title {
      font-size: 56px;
      line-height: 1.05;
      font-weight: 800;
      letter-spacing: -0.03em;
    }
    .subtitle {
      margin-top: 18px;
      font-size: 24px;
      line-height: 1.45;
      color: ${BRAND.muted};
    }
    .card {
      border: 1px solid rgba(0,240,255,0.18);
      background: rgba(10,14,20,0.72);
      border-radius: 22px;
      padding: 24px;
      box-shadow: inset 0 1px 0 rgba(255,255,255,0.05), 0 0 40px rgba(0,240,255,0.08);
    }
    .price {
      font-size: 42px;
      font-weight: 800;
      color: ${BRAND.cyan};
      text-shadow: 0 0 30px rgba(0,240,255,0.35);
    }
    .list {
      list-style: none;
      display: grid;
      gap: 14px;
    }
    .list li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 22px;
      line-height: 1.35;
      color: ${BRAND.soft};
    }
    .list li::before {
      content: "▸";
      color: ${BRAND.cyan};
      flex-shrink: 0;
      margin-top: 2px;
    }
    .cta {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 18px 28px;
      border-radius: 999px;
      background: linear-gradient(135deg, rgba(0,240,255,0.18), rgba(0,102,255,0.22));
      border: 1px solid rgba(0,240,255,0.35);
      color: ${BRAND.cyan};
      font-size: 22px;
      font-weight: 700;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
  `;
}
