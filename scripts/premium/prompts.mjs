/** Replicate Kling v2.6 prompts — Strong Web premium showcase */

export const NEGATIVE =
  "blurry, low quality, distorted faces, text artifacts, watermark, logo gibberish, cartoon, ugly, static, boring";

export const CLIPS = [
  {
    id: "01-city",
    duration: 10,
    aspect_ratio: "9:16",
    audio: false,
    scene: "Scene 1 — Hook",
    trimTo: 8,
    prompt: `Cinematic FPV drone flythrough a futuristic cyberpunk megacity at night, towering neon skyscrapers, holographic billboards floating in air, wet asphalt reflections, cyan blue and magenta neon lights, volumetric fog, rain, flying drones in distance, Blade Runner 2049 aesthetic, slow dramatic camera push forward, ultra photorealistic, ray tracing look, 4K cinematic, no readable text on signs`,
  },
  {
    id: "02-hologram",
    duration: 10,
    aspect_ratio: "9:16",
    audio: false,
    scene: "Scene 2 — Brand reveal",
    trimTo: 10,
    prompt: `Giant holographic LED screen in cyberpunk city plaza at night, abstract tech logo assembling from glowing cyan and purple digital particles, energy beams, volumetric light rays, crowd silhouettes below, camera slow orbit around screen, premium Apple-style product reveal atmosphere, ultra realistic, cinematic depth of field, no readable text`,
    imageKey: "logo", // optional image-to-video start frame
  },
  {
    id: "03-montage",
    duration: 5,
    aspect_ratio: "9:16",
    audio: false,
    scene: "Scene 5 — Peak montage",
    trimTo: 5,
    prompt: `Fast energetic cyberpunk city montage, neon streaks, holographic UI fragments, light trails, drone lights, rain on glass, magenta and cyan color grade, dynamic whip pan camera motion, high energy tech commercial, ultra cinematic, no text`,
  },
];
