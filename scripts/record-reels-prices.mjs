import { chromium } from "playwright";
import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { BRAND } from "./social/brand-styles.mjs";

const WIDTH = 1080;
const HEIGHT = 1920;
const DURATION_MS = 18_000;
const OUT_DIR = path.join(process.cwd(), "public", "video");
const WEBM_FILE = path.join(OUT_DIR, "strong-web-prices-ru.webm");
const MP4_FILE = path.join(OUT_DIR, "strong-web-prices-ru.mp4");
const LOGO_PATH = path.join(process.cwd(), "public", "brand", "logo-strongweb.png");
const LOGO_URL = pathToFileURL(LOGO_PATH).href;

const cards = [
  { name: "Сайт-визитка", price: "70 000 ₸", note: "До 5 страниц · форма · WhatsApp" },
  { name: "Landing Page", price: "85 000 ₸", note: "Под рекламу и таргет" },
  { name: "Многостраничный", price: "от 120 000 ₸", note: "Для компаний и брендов" },
];

function buildHtml() {
  const cardBlocks = cards
    .map(
      (c, i) => `
      <div class="card" style="animation: cardIn 600ms ease ${1200 + i * 900}ms both">
        <p class="card-name">${c.name}</p>
        <p class="card-price">${c.price}</p>
        <p class="card-note">${c.note}</p>
      </div>`,
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      overflow: hidden;
      font-family: "Segoe UI", system-ui, sans-serif;
      background: #f4f7fb;
      color: #0f172a;
    }
    .wrap {
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      padding: 96px 64px;
      display: flex;
      flex-direction: column;
      gap: 36px;
    }
    .top {
      display: flex;
      align-items: center;
      gap: 16px;
      animation: fadeUp 700ms ease both;
    }
    .top img { width: 64px; height: 64px; object-fit: contain; }
    .brand { font-size: 34px; font-weight: 800; letter-spacing: -0.02em; }
    .brand span { color: #0066ff; }
    .headline {
      font-size: 58px;
      line-height: 1.05;
      font-weight: 800;
      letter-spacing: -0.03em;
      animation: fadeUp 700ms ease 300ms both;
    }
    .sub {
      font-size: 28px;
      color: #64748b;
      line-height: 1.4;
      animation: fadeUp 700ms ease 500ms both;
    }
    .cards { display: grid; gap: 22px; margin-top: 8px; }
    .card {
      background: #fff;
      border: 1px solid #dbe4f0;
      border-radius: 24px;
      padding: 28px 32px;
      box-shadow: 0 12px 30px rgba(15, 23, 42, 0.06);
    }
    .card-name { font-size: 26px; font-weight: 700; color: #334155; }
    .card-price {
      margin-top: 8px;
      font-size: 44px;
      font-weight: 800;
      color: #0066ff;
    }
    .card-note { margin-top: 8px; font-size: 22px; color: #64748b; }
    .cta {
      margin-top: auto;
      text-align: center;
      padding: 22px 28px;
      border-radius: 18px;
      background: #0066ff;
      color: #fff;
      font-size: 24px;
      font-weight: 700;
      animation: fadeUp 700ms ease 4200ms both;
    }
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(24px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes cardIn {
      from { opacity: 0; transform: translateY(30px); }
      to { opacity: 1; transform: translateY(0); }
    }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="top">
      <img src="${LOGO_URL}" alt="" />
      <div class="brand">Strong<span>Web</span></div>
    </div>
    <h1 class="headline">Сайты для бизнеса</h1>
    <p class="sub">Прозрачные цены · всё под ключ</p>
    <div class="cards">${cardBlocks}</div>
    <div class="cta">WhatsApp · ${BRAND.phone}</div>
  </div>
</body>
</html>`;
}

function convertToMp4(webmPath, mp4Path) {
  if (!ffmpegPath) return;
  const result = spawnSync(
    ffmpegPath,
    ["-y", "-i", webmPath, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", mp4Path],
    { stdio: "inherit" },
  );
  if (result.status !== 0) process.exit(result.status ?? 1);
  const stat = fs.statSync(mp4Path);
  console.log(`Saved ${mp4Path} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const htmlPath = path.join(OUT_DIR, "prices-source.html");
fs.writeFileSync(htmlPath, buildHtml(), "utf8");

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: WIDTH, height: HEIGHT },
  recordVideo: { dir: OUT_DIR, size: { width: WIDTH, height: HEIGHT } },
});

const page = await context.newPage();
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
await page.waitForTimeout(DURATION_MS);

const video = page.video();
await context.close();
await browser.close();

if (!video) {
  console.error("Prices video recording failed.");
  process.exit(1);
}

const recordedPath = await video.path();
if (fs.existsSync(WEBM_FILE)) fs.unlinkSync(WEBM_FILE);
fs.renameSync(recordedPath, WEBM_FILE);

const webmStat = fs.statSync(WEBM_FILE);
console.log(`Saved ${WEBM_FILE} (${(webmStat.size / 1024 / 1024).toFixed(2)} MB)`);
convertToMp4(WEBM_FILE, MP4_FILE);
fs.unlinkSync(htmlPath);
