import ffmpegPath from "ffmpeg-static";
import { spawnSync } from "child_process";
import fs from "fs";
import path from "path";
import { CLIPS } from "./premium/prompts.mjs";

const OUT_DIR = path.join(process.cwd(), "public", "video");
const CLIPS_DIR = path.join(OUT_DIR, "premium", "clips");
const SEG_DIR = path.join(OUT_DIR, "premium", "segments");
const FINAL = path.join(OUT_DIR, "strong-web-premium-9x16.mp4");

const HYBRID = path.join(OUT_DIR, "strong-web-cinematic-raw.webm");
const DEMO = path.join(OUT_DIR, "strong-web-demo-ru.mp4");

function run(args) {
  const r = spawnSync(ffmpegPath, args, { stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

function requireFile(p, hint) {
  if (!fs.existsSync(p)) {
    console.error(`Missing: ${p}\n${hint}`);
    process.exit(1);
  }
}

function trim(src, dest, start, duration, extraFilters = "") {
  const vf = extraFilters
    ? `scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,${extraFilters}`
    : "scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920";
  run([
    "-y",
    "-ss",
    String(start),
    "-i",
    src,
    "-t",
    String(duration),
    "-vf",
    vf,
    "-an",
    "-c:v",
    "libx264",
    "-preset",
    "fast",
    "-crf",
    "18",
    "-pix_fmt",
    "yuv420p",
    dest,
  ]);
}

function concatSegments(files, dest) {
  const listPath = path.join(SEG_DIR, "concat.txt");
  fs.writeFileSync(
    listPath,
    files.map((f) => `file '${f.replace(/\\/g, "/")}'`).join("\n"),
    "utf8",
  );
  run([
    "-y",
    "-f",
    "concat",
    "-safe",
    "0",
    "-i",
    listPath,
    "-vf",
    "eq=contrast=1.1:saturation=1.2,colorbalance=bs=0.08:rs=0.05,unsharp=3:3:0.35",
    "-c:v",
    "libx264",
    "-preset",
    "slow",
    "-crf",
    "17",
    "-pix_fmt",
    "yuv420p",
    "-movflags",
    "+faststart",
    dest,
  ]);
}

if (!ffmpegPath) {
  console.error("ffmpeg-static missing");
  process.exit(1);
}

fs.mkdirSync(SEG_DIR, { recursive: true });

const cityClip = path.join(CLIPS_DIR, "01-city.mp4");
const holoClip = path.join(CLIPS_DIR, "02-hologram.mp4");
const montageClip = path.join(CLIPS_DIR, "03-montage.mp4");

requireFile(cityClip, "Run: npm run generate:premium");
requireFile(holoClip, "Run: npm run generate:premium");
requireFile(montageClip, "Run: npm run generate:premium");

if (!fs.existsSync(HYBRID)) {
  console.log("Hybrid master missing — recording...");
  spawnSync(process.execPath, [path.join(process.cwd(), "scripts", "record-cinematic.mjs")], {
    stdio: "inherit",
  });
}
requireFile(HYBRID, "Run: npm run record:cinematic");
requireFile(DEMO, "Run: npm run record:demo");

const s1 = path.join(SEG_DIR, "s1-city.mp4");
const s2 = path.join(SEG_DIR, "s2-hologram.mp4");
const s3 = path.join(SEG_DIR, "s3-hud.mp4");
const s4 = path.join(SEG_DIR, "s4-demo.mp4");
const s5 = path.join(SEG_DIR, "s5-montage.mp4");
const s6 = path.join(SEG_DIR, "s6-finale.mp4");

const cityDef = CLIPS.find((c) => c.id === "01-city");
trim(cityClip, s1, 0, cityDef?.trimTo ?? 8);
trim(holoClip, s2, 0, CLIPS.find((c) => c.id === "02-hologram")?.trimTo ?? 10);

// HUD + prices from hybrid (18–35s)
trim(HYBRID, s3, 18, 17, "setsar=1");

// Product demo with device frame feel
trim(DEMO, s4, 0, 10, "eq=saturation=1.15:contrast=1.05");

trim(montageClip, s5, 0, 5, "setpts=0.85*PTS");

// Finale from hybrid (50–55s)
trim(HYBRID, s6, 50, 5);

console.log("Assembling premium montage...");
concatSegments([s1, s2, s3, s4, s5, s6], FINAL);

const stat = fs.statSync(FINAL);
console.log(`\nPremium video ready:`);
console.log(`  ${FINAL}`);
console.log(`  ${(stat.size / 1024 / 1024).toFixed(2)} MB · ~55 sec · 1080×1920`);
