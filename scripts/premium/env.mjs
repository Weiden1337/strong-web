import fs from "fs";
import path from "path";

export function loadEnv() {
  const envPath = path.join(process.cwd(), ".env");
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) process.env[key] = val;
  }
}

export function requireReplicateToken() {
  loadEnv();
  const token = process.env.REPLICATE_API_TOKEN;
  if (!token || token.includes("your_token")) {
    console.error(`
REPLICATE_API_TOKEN not configured.

1. Create account: https://replicate.com
2. Get token: https://replicate.com/account/api-tokens
3. Copy .env.example → .env
4. Set REPLICATE_API_TOKEN=r8_...

Estimated cost: ~$1–3 per 10s Kling clip (3 clips ≈ $3–9).
`);
    process.exit(1);
  }
  return token;
}
