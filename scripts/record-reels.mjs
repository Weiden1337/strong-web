import { chromium } from "playwright";
import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { BRAND, baseStyles } from "./social/brand-styles.mjs";

const WIDTH = 1080;
const HEIGHT = 1920;
const DURATION_MS = 22_000;
const OUT_DIR = path.join(process.cwd(), "public", "video");
const WEBM_FILE = path.join(OUT_DIR, "strong-web-reels-ru.webm");
const MP4_FILE = path.join(OUT_DIR, "strong-web-reels-ru.mp4");
const LOGO_PATH = path.join(process.cwd(), "public", "brand", "logo-strongweb.png");
const LOGO_URL = pathToFileURL(LOGO_PATH).href;

const slides = [
  {
    pill: "Strong Web",
    title: `Сайты<br><span>под ключ</span>`,
    text: "Digital-студия · Казахстан",
    cta: "",
  },
  {
    pill: "24/7",
    title: `Клиенты<br><span>не ждут</span>`,
    text: "Сайт принимает заявки, пока вы заняты бизнесом.",
    cta: "",
  },
  {
    pill: "Тарифы",
    title: `Сайт-визитка<br><span>70 000 ₸</span>`,
    text: "Дизайн · адаптив · форма · WhatsApp · SEO · хостинг",
    cta: "",
  },
  {
    pill: "Тарифы",
    title: `Landing<br><span>85 000 ₸</span>`,
    text: "Продающая страница для рекламы и таргета.",
    cta: "",
  },
  {
    pill: "Тарифы",
    title: `Многостраничный<br><span>от 120 000 ₸</span>`,
    text: "Для компаний, брендов и масштабных проектов.",
    cta: "",
  },
  {
    pill: "Старт",
    title: `Напишите<br><span>в WhatsApp</span>`,
    text: "Обсудим проект и подберём пакет под ваш бизнес.",
    cta: `WhatsApp · ${BRAND.phone}`,
  },
];

function buildReelsHtml() {
  const slideHtml = slides
    .map(
      (s) => `
      <section class="slide">
        <div class="pill">${s.pill}</div>
        <div class="logo"><img src="${LOGO_URL}" alt="" /></div>
        <h1>${s.title}</h1>
        <p>${s.text}</p>
        ${s.cta ? `<div class="cta">${s.cta}</div>` : ""}
      </section>`,
    )
    .join("");

  const step = 100 / slides.length;

  return `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8" />
  <style>
    ${baseStyles()}
    html, body {
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      overflow: hidden;
    }
    .track {
      display: flex;
      flex-direction: column;
      width: ${WIDTH}px;
      animation: reel ${DURATION_MS}ms linear infinite;
    }
    .slide {
      position: relative;
      width: ${WIDTH}px;
      height: ${HEIGHT}px;
      padding: 120px 72px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 28px;
    }
    .slide::before {
      content: "";
      position: absolute;
      inset: 0;
      background:
        radial-gradient(circle at 50% 20%, rgba(0,240,255,0.12), transparent 45%),
        radial-gradient(circle at 80% 80%, rgba(139,92,246,0.12), transparent 40%);
      pointer-events: none;
    }
    .slide > * { position: relative; z-index: 1; }
    .logo img {
      width: 88px;
      height: 88px;
      object-fit: contain;
      filter: drop-shadow(0 0 24px rgba(0,240,255,0.35));
    }
    h1 {
      font-size: 72px;
      line-height: 1.02;
      font-weight: 800;
      letter-spacing: -0.03em;
    }
    h1 span { color: ${BRAND.cyan}; text-shadow: 0 0 40px rgba(0,240,255,0.35); }
    p {
      font-size: 28px;
      line-height: 1.45;
      color: ${BRAND.muted};
      max-width: 90%;
    }
    @keyframes reel {
      ${slides
        .map((_, i) => {
          const start = (i * step).toFixed(2);
          const hold = ((i + 0.85) * step).toFixed(2);
          const end = ((i + 1) * step).toFixed(2);
          return `
      ${start}%, ${hold}% { transform: translateY(-${i * HEIGHT}px); }
      ${end}% { transform: translateY(-${Math.min(i + 1, slides.length - 1) * HEIGHT}px); }`;
        })
        .join("")}
      100% { transform: translateY(-${(slides.length - 1) * HEIGHT}px); }
    }
  </style>
</head>
<body class="bg">
  <div class="track">${slideHtml}</div>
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

const htmlPath = path.join(OUT_DIR, "reels-source.html");
fs.writeFileSync(htmlPath, buildReelsHtml(), "utf8");

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: WIDTH, height: HEIGHT },
  recordVideo: { dir: OUT_DIR, size: { width: WIDTH, height: HEIGHT } },
  colorScheme: "dark",
  locale: "ru-RU",
});

const page = await context.newPage();
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
await page.waitForTimeout(DURATION_MS + 500);

const video = page.video();
await context.close();
await browser.close();

if (!video) {
  console.error("Reels recording failed.");
  process.exit(1);
}

const recordedPath = await video.path();
if (fs.existsSync(WEBM_FILE)) fs.unlinkSync(WEBM_FILE);
fs.renameSync(recordedPath, WEBM_FILE);

const webmStat = fs.statSync(WEBM_FILE);
console.log(`Saved ${WEBM_FILE} (${(webmStat.size / 1024 / 1024).toFixed(2)} MB)`);
convertToMp4(WEBM_FILE, MP4_FILE);
fs.unlinkSync(htmlPath);
