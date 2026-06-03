import { chromium } from "playwright";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { baseStyles } from "./social/brand-styles.mjs";
import { CAROUSEL_SLIDES } from "./social/carousel-slides.mjs";

const WIDTH = 1080;
const HEIGHT = 1350;
const OUT_DIR = path.join(process.cwd(), "public", "social", "ru", "carousel");
const LOGO_PATH = path.join(process.cwd(), "public", "brand", "logo-strongweb.png");
const LOGO_URL = pathToFileURL(LOGO_PATH).href;

function slideDocument(bodyHtml) {
  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <style>
    ${baseStyles()}
    html, body { width: ${WIDTH}px; height: ${HEIGHT}px; }
    .frame {
      position: relative;
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
    }
    .frame::after {
      content: "";
      position: absolute;
      inset: 0;
      border: 1px solid rgba(0,240,255,0.08);
      pointer-events: none;
    }
  </style>
</head>
<body>
  <div class="frame bg">${bodyHtml}</div>
</body>
</html>`;
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } });

for (const slide of CAROUSEL_SLIDES) {
  const html = slideDocument(slide.html(LOGO_URL));
  const tmp = path.join(OUT_DIR, `${slide.id}.html`);
  const out = path.join(OUT_DIR, `${slide.id}.png`);
  fs.writeFileSync(tmp, html, "utf8");
  await page.goto(pathToFileURL(tmp).href, { waitUntil: "networkidle" });
  await page.waitForTimeout(300);
  await page.screenshot({ path: out, type: "png" });
  fs.unlinkSync(tmp);
  console.log(`Saved ${out}`);
}

await browser.close();
console.log(`Carousel ready: ${OUT_DIR}`);
