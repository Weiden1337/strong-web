import { chromium } from "playwright";
import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.PROMO_URL ?? "http://localhost:3000";
const WIDTH = 1080;
const HEIGHT = 1920;
const OUT_DIR = path.join(process.cwd(), "public", "video");
const WEBM_FILE = path.join(OUT_DIR, "strong-web-demo-ru.webm");
const MP4_FILE = path.join(OUT_DIR, "strong-web-demo-ru.mp4");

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

async function scrollToSection(page, selector, pauseMs) {
  await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: "instant", block: "start" });
  }, selector);
  await page.waitForTimeout(pauseMs);
}

async function smoothScrollBy(page, delta, steps, stepDelay) {
  await page.evaluate(
    async ({ delta, steps, stepDelay }) => {
      const delay = (ms) => new Promise((r) => setTimeout(r, ms));
      const step = delta / steps;
      for (let i = 0; i < steps; i++) {
        window.scrollBy(0, step);
        await delay(stepDelay);
      }
    },
    { delta, steps, stepDelay },
  );
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: WIDTH, height: HEIGHT },
  recordVideo: { dir: OUT_DIR, size: { width: WIDTH, height: HEIGHT } },
  colorScheme: "dark",
  locale: "ru-RU",
  isMobile: true,
  hasTouch: true,
});

const page = await context.newPage();
await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 60_000 });
await page.waitForTimeout(3500);

await scrollToSection(page, "#main", 1500);
await scrollToSection(page, "#about", 2200);
await smoothScrollBy(page, 600, 12, 80);
await scrollToSection(page, "#pricing", 3200);
await smoothScrollBy(page, 400, 10, 70);
await scrollToSection(page, "#packages", 2800);
await scrollToSection(page, "#cta", 3500);
await page.waitForTimeout(1200);

const video = page.video();
await context.close();
await browser.close();

if (!video) {
  console.error("Demo recording failed.");
  process.exit(1);
}

const recordedPath = await video.path();
if (fs.existsSync(WEBM_FILE)) fs.unlinkSync(WEBM_FILE);
fs.renameSync(recordedPath, WEBM_FILE);

const webmStat = fs.statSync(WEBM_FILE);
console.log(`Saved ${WEBM_FILE} (${(webmStat.size / 1024 / 1024).toFixed(2)} MB)`);
convertToMp4(WEBM_FILE, MP4_FILE);
