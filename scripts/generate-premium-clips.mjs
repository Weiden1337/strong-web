import Replicate from "replicate";
import fs from "fs";
import path from "path";
import { pipeline } from "stream/promises";
import { CLIPS, NEGATIVE } from "./premium/prompts.mjs";
import { requireReplicateToken } from "./premium/env.mjs";

const CLIPS_DIR = path.join(process.cwd(), "public", "video", "premium", "clips");
const LOGO = path.join(process.cwd(), "public", "brand", "logo-strongweb.png");
const MODEL = "kwaivgi/kling-v2.6";

const args = new Set(process.argv.slice(2));
const force = args.has("--force");
const dryRun = args.has("--dry-run");
const only = args.has("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null;

if (!dryRun) requireReplicateToken();
else {
  const { loadEnv } = await import("./premium/env.mjs");
  loadEnv();
}

async function downloadOutput(output, dest) {
  let url = output;
  if (output && typeof output === "object") {
    if (typeof output.url === "function") url = output.url();
    else if (typeof output.href === "string") url = output.href;
    else if (Array.isArray(output)) url = output[0];
  }
  if (!url || typeof url !== "string") {
    throw new Error(`Unexpected Replicate output: ${JSON.stringify(output)}`);
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed: ${res.status} ${url}`);
  await pipeline(res.body, fs.createWriteStream(dest));
}

async function generateClip(replicate, clip) {
  const out = path.join(CLIPS_DIR, `${clip.id}.mp4`);
  if (fs.existsSync(out) && !force) {
    console.log(`Skip ${clip.id} (exists). Use --force to regenerate.`);
    return out;
  }

  const input = {
    prompt: clip.prompt,
    duration: clip.duration,
    aspect_ratio: clip.aspect_ratio,
    negative_prompt: NEGATIVE,
    audio: clip.audio ?? false,
  };

  if (clip.imageKey === "logo" && fs.existsSync(LOGO)) {
    input.image = fs.createReadStream(LOGO);
  }

  console.log(`\n▶ ${clip.id} — ${clip.scene}`);
  console.log(`  Model: ${MODEL}`);
  console.log(`  Duration: ${clip.duration}s · ${clip.aspect_ratio}`);

  if (dryRun) {
    console.log(`  Prompt: ${clip.prompt.slice(0, 120)}...`);
    return out;
  }

  console.log("  Generating (this may take 3–8 min)...");
  try {
    const output = await replicate.run(MODEL, { input });
    await downloadOutput(output, out);
  } catch (err) {
    if (err?.response?.status === 402 || String(err?.message).includes("402")) {
      console.error(`
  Insufficient Replicate credit (402).

  Add balance: https://replicate.com/account/billing#billing
  Kling v2.6 ≈ $1–3 per clip · 3 clips ≈ $3–9

  After top-up, wait 2–3 min and run:
    npm run generate:premium:full
`);
      process.exit(1);
    }
    throw err;
  }
  const mb = (fs.statSync(out).size / 1024 / 1024).toFixed(2);
  console.log(`  Saved ${out} (${mb} MB)`);
  return out;
}

fs.mkdirSync(CLIPS_DIR, { recursive: true });

const replicate = dryRun ? null : new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
const list = only ? CLIPS.filter((c) => c.id === only) : CLIPS;

if (only && list.length === 0) {
  console.error(`Unknown clip id: ${only}`);
  process.exit(1);
}

console.log(`Premium AI clips: ${list.length} · output: ${CLIPS_DIR}`);
if (dryRun) console.log("DRY RUN — no API calls\n");

for (const clip of list) {
  await generateClip(replicate, clip);
}

console.log("\nDone. Run: npm run assemble:premium");
