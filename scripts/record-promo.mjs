import { chromium } from "playwright";
import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";

const BASE_URL = process.env.PROMO_URL ?? "http://localhost:3000";
const OUT_DIR = path.join(process.cwd(), "public", "video");
const WEBM_FILE = path.join(OUT_DIR, "strong-web-promo.webm");
const MP4_FILE = path.join(OUT_DIR, "strong-web-promo.mp4");

function convertToMp4(webmPath) {
  if (!ffmpegPath) {
    console.warn("ffmpeg-static not available; MP4 export skipped.");
    return;
  }

  const result = spawnSync(
    ffmpegPath,
    ["-y", "-i", webmPath, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", MP4_FILE],
    { stdio: "inherit" },
  );

  if (result.status !== 0) {
    console.error("MP4 conversion failed.");
    process.exit(result.status ?? 1);
  }

  const stat = fs.statSync(MP4_FILE);
  console.log(`Saved ${MP4_FILE} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
}

fs.mkdirSync(OUT_DIR, { recursive: true });

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1920, height: 1080 },
  recordVideo: {
    dir: OUT_DIR,
    size: { width: 1920, height: 1080 },
  },
  colorScheme: "dark",
  locale: "ru-RU",
});

const page = await context.newPage();
await page.goto(BASE_URL, { waitUntil: "networkidle", timeout: 60_000 });
await page.waitForTimeout(4000);

await page.evaluate(async () => {
  const delay = (ms) => new Promise((r) => setTimeout(r, ms));
  const max = Math.max(0, document.body.scrollHeight - window.innerHeight);
  const steps = 48;
  for (let i = 0; i <= steps; i++) {
    window.scrollTo({ top: (max * i) / steps, behavior: "instant" });
    await delay(140);
  }
});

await page.waitForTimeout(2500);

const video = page.video();
await context.close();
await browser.close();

if (!video) {
  console.error("Video recording failed: no video handle.");
  process.exit(1);
}

const recordedPath = await video.path();
if (fs.existsSync(WEBM_FILE)) fs.unlinkSync(WEBM_FILE);
fs.renameSync(recordedPath, WEBM_FILE);

const webmStat = fs.statSync(WEBM_FILE);
console.log(`Saved ${WEBM_FILE} (${(webmStat.size / 1024 / 1024).toFixed(2)} MB)`);
convertToMp4(WEBM_FILE);
