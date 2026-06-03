import { spawnSync } from "child_process";
import path from "path";
import { loadEnv } from "./premium/env.mjs";

loadEnv();

const skipAi = process.env.PREMIUM_SKIP_AI === "1";

if (!skipAi) {
  console.log("Step 1/2 — Generate AI clips via Replicate (Kling v2.6)...\n");
  const r1 = spawnSync(process.execPath, [path.join(process.cwd(), "scripts", "generate-premium-clips.mjs")], {
    stdio: "inherit",
  });
  if (r1.status !== 0) process.exit(r1.status ?? 1);
} else {
  console.log("Skipping AI generation (PREMIUM_SKIP_AI=1)\n");
}

console.log("\nStep 2/2 — Assemble premium montage...\n");
const r2 = spawnSync(process.execPath, [path.join(process.cwd(), "scripts", "assemble-premium.mjs")], {
  stdio: "inherit",
});
process.exit(r2.status ?? 0);
