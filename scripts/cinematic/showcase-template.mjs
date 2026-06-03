import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import { CINEMATIC } from "./config.mjs";

const { brand: B, durationMs, width: W, height: H } = CINEMATIC;

export function buildShowcaseHtml(logoUrl, demoVideoUrl) {
  const hudCards = CINEMATIC.hud
    .map(
      (h, i) => `
      <div class="hud-card" data-hud="${i}">
        <div class="hud-tag">MODULE 0${i + 1}</div>
        <div class="hud-title">${h.title}</div>
        <div class="hud-sub">${h.sub}</div>
        <div class="hud-stat">${h.stat}</div>
        <div class="hud-bar"><span></span></div>
      </div>`,
    )
    .join("");

  const priceCards = CINEMATIC.packages
    .map(
      (p) => `
      <div class="price-card">
        <span>${p.name}</span>
        <strong>${p.price}</strong>
      </div>`,
    )
    .join("");

  const bootSteps = CINEMATIC.boot
    .map((s, i) => `<span class="boot-step" data-step="${i}">[${s}]</span>`)
    .join('<span class="boot-arrow">→</span>');

  return `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: ${W}px; height: ${H}px; overflow: hidden;
    background: ${B.void}; color: ${B.soft};
    font-family: "Segoe UI", system-ui, sans-serif;
  }
  canvas#city { position: fixed; inset: 0; z-index: 0; }
  .vignette {
    position: fixed; inset: 0; z-index: 1; pointer-events: none;
    background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.75) 100%);
  }
  .scanlines {
    position: fixed; inset: 0; z-index: 90; pointer-events: none; opacity: 0.06;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,0.5) 2px, rgba(0,240,255,0.5) 3px);
  }
  .scene {
    position: fixed; inset: 0; z-index: 10;
    opacity: 0; pointer-events: none;
    transition: opacity 0.6s ease;
  }
  .scene.active { opacity: 1; }

  /* Scene 1 */
  .hero-text {
    position: absolute; left: 64px; right: 64px; bottom: 280px;
    text-align: center;
  }
  .hero-text .line1 {
    font-size: 22px; letter-spacing: 0.45em; color: ${B.cyan};
    text-transform: uppercase; opacity: 0; transform: translateY(30px);
  }
  .hero-text .line2 {
    margin-top: 24px; font-size: 58px; font-weight: 800; letter-spacing: 0.08em;
    text-shadow: 0 0 60px rgba(0,240,255,0.45); opacity: 0; transform: translateY(40px);
  }
  .hero-text .line3 {
    margin-top: 16px; font-size: 20px; letter-spacing: 0.35em; color: ${B.muted};
    text-transform: uppercase; opacity: 0;
  }

  /* Scene 2 */
  #s2 { display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 36px; }
  .holo-frame {
    width: 720px; height: 720px; border: 1px solid rgba(0,240,255,0.35);
    border-radius: 32px; position: relative;
    background: rgba(10,14,20,0.55); backdrop-filter: blur(12px);
    box-shadow: 0 0 80px rgba(0,102,255,0.25), inset 0 0 60px rgba(0,240,255,0.06);
    display: flex; align-items: center; justify-content: center;
  }
  .logo-wrap { position: relative; width: 320px; height: 320px; }
  .logo-wrap img {
    width: 100%; height: 100%; object-fit: contain;
    filter: drop-shadow(0 0 40px rgba(0,240,255,0.6));
    opacity: 0; transform: scale(0.6);
  }
  canvas#particles { position: absolute; inset: -80px; }
  .boot-line {
    font-family: Consolas, monospace; font-size: 22px; color: ${B.cyan};
    letter-spacing: 0.08em; opacity: 0;
  }
  .boot-step { opacity: 0.3; transition: all 0.3s; }
  .boot-step.lit { opacity: 1; color: ${B.cyan}; text-shadow: 0 0 20px ${B.cyan}; }
  .boot-arrow { color: ${B.violet}; margin: 0 8px; }

  /* Scene 3 */
  #s3 { padding: 140px 48px; display: flex; flex-direction: column; gap: 24px; }
  .s3-label { font-size: 18px; letter-spacing: 0.35em; color: ${B.cyan}; text-transform: uppercase; }
  .hud-card {
    border: 1px solid rgba(0,240,255,0.22); border-radius: 24px;
    padding: 28px 32px; background: rgba(10,14,20,0.75);
    transform: translateX(80px); opacity: 0;
    box-shadow: 0 0 50px rgba(0,102,255,0.12);
  }
  .hud-card.show { opacity: 1; transform: translateX(0); transition: all 0.55s cubic-bezier(0.22,1,0.36,1); }
  .hud-tag { font-size: 14px; letter-spacing: 0.25em; color: ${B.violet}; }
  .hud-title { margin-top: 8px; font-size: 36px; font-weight: 800; }
  .hud-sub { margin-top: 8px; font-size: 20px; color: ${B.muted}; }
  .hud-stat { margin-top: 16px; font-size: 28px; font-weight: 700; color: ${B.cyan}; }
  .hud-bar { margin-top: 12px; height: 4px; background: rgba(255,255,255,0.08); border-radius: 99px; overflow: hidden; }
  .hud-bar span { display: block; height: 100%; width: 0; background: linear-gradient(90deg, ${B.electric}, ${B.cyan}); transition: width 1s ease; }
  .hud-card.show .hud-bar span { width: 100%; }
  .price-row { display: flex; gap: 12px; margin-top: auto; flex-wrap: wrap; }
  .price-card {
    flex: 1; min-width: 140px; padding: 16px; border-radius: 16px;
    border: 1px solid rgba(139,92,246,0.35); background: rgba(139,92,246,0.08);
    text-align: center; opacity: 0; transform: translateY(20px);
  }
  .price-card.show { opacity: 1; transform: translateY(0); transition: all 0.5s ease; }
  .price-card span { display: block; font-size: 14px; color: ${B.muted}; }
  .price-card strong { display: block; margin-top: 6px; font-size: 22px; color: ${B.cyan}; }

  /* Scene 4 */
  #s4 { display: flex; align-items: center; justify-content: center; }
  .device {
    width: 880px; padding: 24px; border-radius: 48px;
    border: 2px solid rgba(0,240,255,0.35);
    background: linear-gradient(145deg, rgba(10,14,20,0.95), rgba(0,102,255,0.12));
    box-shadow: 0 0 100px rgba(0,240,255,0.2), inset 0 0 40px rgba(0,240,255,0.05);
  }
  .device-label {
    text-align: center; margin-bottom: 16px; font-size: 16px;
    letter-spacing: 0.3em; color: ${B.cyan}; text-transform: uppercase;
  }
  .device video {
    width: 100%; border-radius: 28px; display: block;
    filter: saturate(1.15) contrast(1.08);
  }

  /* Scene 5 montage */
  #s5 { background: ${B.void}; }
  .flash {
    position: absolute; inset: 0; opacity: 0;
    background-size: cover; background-position: center;
    mix-blend-mode: screen;
  }

  /* Scene 6 */
  #s6 {
    display: flex; flex-direction: column; align-items: center; justify-content: center;
    gap: 32px; text-align: center;
  }
  .finale-logo img {
    width: 200px; height: 200px; object-fit: contain;
    filter: drop-shadow(0 0 60px rgba(0,240,255,0.7));
    animation: pulse 2.5s ease-in-out infinite;
  }
  .finale-name { font-size: 72px; font-weight: 800; letter-spacing: -0.02em; opacity: 0; transform: scale(0.9); }
  .finale-name span { color: ${B.cyan}; }
  .finale-tag { font-size: 28px; color: ${B.muted}; max-width: 780px; line-height: 1.4; opacity: 0; }
  .finale-cta {
    padding: 20px 36px; border-radius: 999px; font-size: 22px; font-weight: 700;
    border: 1px solid rgba(0,240,255,0.45);
    background: linear-gradient(135deg, rgba(0,240,255,0.15), rgba(0,102,255,0.25));
    color: ${B.cyan}; letter-spacing: 0.06em; opacity: 0;
  }
  .ring {
    position: absolute; width: 520px; height: 520px; border-radius: 50%;
    border: 1px solid rgba(0,240,255,0.2);
    box-shadow: 0 0 80px rgba(139,92,246,0.25);
    animation: spin 12s linear infinite;
  }
  @keyframes pulse { 0%,100%{ transform: scale(1); } 50%{ transform: scale(1.04); } }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>
</head>
<body>
  <canvas id="city"></canvas>
  <div class="vignette"></div>
  <div class="scanlines"></div>

  <section id="s1" class="scene">
    <div class="hero-text">
      <div class="line1">Digital Infrastructure · 24/7</div>
      <div class="line2">THE FUTURE<br>STARTS NOW</div>
      <div class="line3">Strong Web · Kazakhstan</div>
    </div>
  </section>

  <section id="s2" class="scene">
    <div class="holo-frame">
      <div class="logo-wrap">
        <canvas id="particles"></canvas>
        <img src="${logoUrl}" alt="" id="brand-logo" />
      </div>
    </div>
    <div class="boot-line" id="boot-line">SYS_BOOT :: ${bootSteps}</div>
  </section>

  <section id="s3" class="scene">
    <div class="s3-label">Command Center</div>
    ${hudCards}
    <div class="price-row">${priceCards}</div>
  </section>

  <section id="s4" class="scene">
    <div class="device">
      <div class="device-label">Live Product · strongweb</div>
      <video id="demo" src="${demoVideoUrl}" muted playsinline preload="auto"></video>
    </div>
  </section>

  <section id="s5" class="scene"></section>

  <section id="s6" class="scene">
    <div class="ring"></div>
    <div class="finale-logo"><img src="${logoUrl}" alt="" /></div>
    <div class="finale-name">Strong<span>Web</span></div>
    <div class="finale-tag">${CINEMATIC.tagline}</div>
    <div class="finale-cta">WhatsApp · ${CINEMATIC.phone}</div>
  </section>

<script>
const DURATION = ${durationMs};
const scenes = [
  { id: 's1', start: 0, end: 8000 },
  { id: 's2', start: 8000, end: 18000 },
  { id: 's3', start: 18000, end: 35000 },
  { id: 's4', start: 35000, end: 45000 },
  { id: 's5', start: 45000, end: 50000 },
  { id: 's6', start: 50000, end: 55000 },
];

// City canvas
const city = document.getElementById('city');
const ctx = city.getContext('2d');
city.width = ${W}; city.height = ${H};
const buildings = Array.from({length: 40}, (_, i) => ({
  x: i * 48 - 20, w: 30 + Math.random() * 50, h: 200 + Math.random() * 500,
  speed: 0.4 + Math.random() * 0.8, hue: Math.random() > 0.5 ? 190 : 280
}));
const rain = Array.from({length: 120}, () => ({
  x: Math.random() * ${W}, y: Math.random() * ${H},
  l: 8 + Math.random() * 16, s: 4 + Math.random() * 8
}));
let camX = 0, t0 = null;

function drawCity(t) {
  ctx.fillStyle = '${B.void}';
  ctx.fillRect(0, 0, ${W}, ${H});
  const g = ctx.createLinearGradient(0, 0, 0, ${H});
  g.addColorStop(0, '#050810'); g.addColorStop(1, '#0a0820');
  ctx.fillStyle = g; ctx.fillRect(0, 0, ${W}, ${H});
  camX += 0.6;
  buildings.forEach(b => {
    const x = ((b.x - camX * b.speed) % (${W} + 100)) - 50;
    const base = ${H} - 200;
    ctx.fillStyle = '#060912';
    ctx.fillRect(x, base - b.h, b.w, b.h);
    for (let wy = base - b.h + 20; wy < base - 30; wy += 28) {
      for (let wx = x + 6; wx < x + b.w - 8; wx += 14) {
        if (Math.random() > 0.55) {
          ctx.fillStyle = 'hsla(' + b.hue + ',100%,65%,' + (0.15 + Math.random()*0.35) + ')';
          ctx.fillRect(wx, wy, 8, 12);
        }
      }
    }
  });
  // wet ground reflection
  const rg = ctx.createLinearGradient(0, ${H}-220, 0, ${H});
  rg.addColorStop(0, 'transparent'); rg.addColorStop(1, 'rgba(0,240,255,0.08)');
  ctx.fillStyle = rg; ctx.fillRect(0, ${H}-220, ${W}, 220);
  rain.forEach(r => {
    r.y += r.s; if (r.y > ${H}) { r.y = -10; r.x = Math.random() * ${W}; }
    ctx.strokeStyle = 'rgba(0,240,255,0.25)'; ctx.beginPath();
    ctx.moveTo(r.x, r.y); ctx.lineTo(r.x - 1, r.y + r.l); ctx.stroke();
  });
}

// Particles for logo
const pCanvas = document.getElementById('particles');
const pCtx = pCanvas.getContext('2d');
pCanvas.width = 480; pCanvas.height = 480;
const particles = Array.from({length: 200}, () => ({
  x: 240 + (Math.random()-0.5)*300, y: 240 + (Math.random()-0.5)*300,
  tx: 240, ty: 240, r: 1 + Math.random()*2,
  color: Math.random() > 0.5 ? '${B.cyan}' : '${B.violet}'
}));

function drawParticles(progress) {
  pCtx.clearRect(0,0,480,480);
  particles.forEach(p => {
    const ease = Math.min(1, progress * 1.2);
    const x = p.x + (p.tx - p.x) * ease;
    const y = p.y + (p.ty - p.y) * ease;
    pCtx.beginPath(); pCtx.arc(x, y, p.r, 0, Math.PI*2);
    pCtx.fillStyle = p.color; pCtx.globalAlpha = 0.4 + ease * 0.6; pCtx.fill();
  });
  pCtx.globalAlpha = 1;
}

function setScene(elapsed) {
  scenes.forEach(s => {
    const el = document.getElementById(s.id);
    el.classList.toggle('active', elapsed >= s.start && elapsed < s.end);
  });

  // S1 text
  if (elapsed >= 500 && elapsed < 8000) {
    const p = Math.min(1, (elapsed - 500) / 1200);
    document.querySelector('.line1').style.opacity = p;
    document.querySelector('.line1').style.transform = 'translateY(' + (30 - 30*p) + 'px)';
    document.querySelector('.line2').style.opacity = Math.min(1, (elapsed - 1200) / 1000);
    document.querySelector('.line2').style.transform = 'translateY(' + Math.max(0, 40 - (elapsed-1200)/25) + 'px)';
    document.querySelector('.line3').style.opacity = Math.min(1, (elapsed - 2200) / 800);
  }

  // S2 logo assembly
  if (elapsed >= 8000 && elapsed < 18000) {
    const local = elapsed - 8000;
    drawParticles(Math.min(1, local / 5000));
    const logo = document.getElementById('brand-logo');
    const lp = Math.min(1, Math.max(0, (local - 3500) / 2500));
    logo.style.opacity = lp;
    logo.style.transform = 'scale(' + (0.6 + lp * 0.4) + ')';
    document.getElementById('boot-line').style.opacity = Math.min(1, local / 800);
    document.querySelectorAll('.boot-step').forEach((el, i) => {
      el.classList.toggle('lit', local > 1500 + i * 1800);
    });
  }

  // S3 HUD
  if (elapsed >= 18000 && elapsed < 35000) {
    const local = elapsed - 18000;
    document.querySelectorAll('.hud-card').forEach((el, i) => {
      el.classList.toggle('show', local > i * 3800 && local < i * 3800 + 3600);
    });
    document.querySelectorAll('.price-card').forEach((el, i) => {
      el.classList.toggle('show', local > 14000 + i * 300);
    });
  }

  // S4 video
  if (elapsed >= 35000 && elapsed < 45000) {
    const v = document.getElementById('demo');
    if (v.paused && v.readyState >= 2) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  } else {
    const v = document.getElementById('demo');
    if (!v.paused) v.pause();
  }

  // S5 montage flashes
  if (elapsed >= 45000 && elapsed < 50000) {
    const s5 = document.getElementById('s5');
    const idx = Math.floor((elapsed - 45000) / 400) % 6;
    s5.style.background = 'radial-gradient(circle, hsla(' + (190 + idx*20) + ',100%,60%,0.35), ${B.void} 70%)';
    s5.style.opacity = 1;
  }

  // S6 finale
  if (elapsed >= 50000) {
    const local = elapsed - 50000;
    const fn = document.querySelector('.finale-name');
    const ft = document.querySelector('.finale-tag');
    const fc = document.querySelector('.finale-cta');
    const fp = Math.min(1, local / 800);
    fn.style.opacity = fp; fn.style.transform = 'scale(' + (0.9 + fp*0.1) + ')';
    ft.style.opacity = Math.min(1, (local - 600) / 700);
    fc.style.opacity = Math.min(1, (local - 1400) / 700);
  }
}

function frame(ts) {
  if (!t0) t0 = ts;
  const elapsed = ts - t0;
  drawCity(elapsed);
  setScene(elapsed);
  if (elapsed < DURATION) requestAnimationFrame(frame);
  else document.body.dataset.done = '1';
}
requestAnimationFrame(frame);
</script>
</body>
</html>`;
}

export function writeShowcaseHtml(outPath, logoPath, demoVideoPath) {
  const logoUrl = pathToFileURL(logoPath).href;
  const demoUrl = pathToFileURL(demoVideoPath).href;
  const html = buildShowcaseHtml(logoUrl, demoUrl);
  fs.writeFileSync(outPath, html, "utf8");
  return outPath;
}
