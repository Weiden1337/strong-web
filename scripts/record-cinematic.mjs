import { chromium } from "playwright";
import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { CINEMATIC } from "./cinematic/config.mjs";
import { writeShowcaseHtml } from "./cinematic/showcase-template.mjs";

const OUT_DIR = path.join(process.cwd(), "public", "video");
const DEMO_MP4 = path.join(OUT_DIR, "strong-web-demo-ru.mp4");
const WEBM_RAW = path.join(OUT_DIR, "strong-web-cinematic-raw.webm");
const MP4_9X16 = path.join(OUT_DIR, "strong-web-cinematic-9x16.mp4");
const LOGO = path.join(process.cwd(), "public", "brand", "logo-strongweb.png");

function run(cmd, args) {
  const r = spawnSync(cmd, args, { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

function ensureDemo() {
  if (fs.existsSync(DEMO_MP4)) return;
  console.log("Demo clip missing — generating...");
  run(process.execPath, [path.join(process.cwd(), "scripts", "record-reels-demo.mjs")]);
}

function gradeAndExport(webmPath, mp4Path) {
  if (!ffmpegPath) {
    console.error("ffmpeg-static not available.");
    process.exit(1);
  }
  run(ffmpegPath, [
    "-y",
    "-i",
    webmPath,
    "-vf",
    [
      "scale=1080:1920:flags=lanczos",
      "eq=contrast=1.12:brightness=-0.04:saturation=1.28",
      "colorbalance=rs=0.06:gs=-0.02:bs=0.1",
      "unsharp=3:3:0.4",
    ].join(","),
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "18",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    mp4Path,
  ]);
  const stat = fs.statSync(mp4Path);
  console.log(`Saved ${mp4Path} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
}

async function recordShowcase(htmlPath) {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: CINEMATIC.width, height: CINEMATIC.height },
    recordVideo: {
      dir: OUT_DIR,
      size: { width: CINEMATIC.width, height: CINEMATIC.height },
    },
    colorScheme: "dark",
    locale: "ru-RU",
  });

  const page = await context.newPage();
  await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "networkidle" });
  await page.waitForFunction(() => document.body.dataset.done === "1", null, {
    timeout: CINEMATIC.durationMs + 15_000,
  });
  await page.waitForTimeout(800);

  const video = page.video();
  await context.close();
  await browser.close();

  if (!video) {
    console.error("Cinematic recording failed.");
    process.exit(1);
  }

  const recorded = await video.path();
  if (fs.existsSync(WEBM_RAW)) fs.unlinkSync(WEBM_RAW);
  fs.renameSync(recorded, WEBM_RAW);
  const stat = fs.statSync(WEBM_RAW);
  console.log(`Recorded ${WEBM_RAW} (${(stat.size / 1024 / 1024).toFixed(2)} MB)`);
}

ensureDemo();

const htmlPath = path.join(OUT_DIR, "cinematic-showcase.html");
writeShowcaseHtml(htmlPath, LOGO, DEMO_MP4);

await recordShowcase(htmlPath);
gradeAndExport(WEBM_RAW, MP4_9X16);
fs.unlinkSync(htmlPath);

console.log("\nHybrid cinematic ready:");
console.log(`  Reels: ${MP4_9X16}`);
