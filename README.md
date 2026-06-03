# Strong Web

Ultra-modern cyber intelligence landing — Next.js, Tailwind CSS v4, Framer Motion, GSAP, React Three Fiber.

## Stack

- **Next.js 16** (App Router)
- **Tailwind CSS v4**
- **Framer Motion** — UI micro-interactions & reveals
- **GSAP + ScrollTrigger** — cinematic scroll animations
- **Three.js / R3F** — 3D network hero background

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Structure

```
src/
├── app/              # Layout, globals, page
├── components/
│   ├── effects/      # Particles, grid, mouse glow
│   ├── layout/       # Header, Footer
│   ├── providers/    # GSAP registration
│   ├── sections/     # All page sections
│   ├── three/        # R3F network scene
│   └── ui/           # Buttons, terminal, reveal
├── hooks/
└── lib/              # Constants, GSAP utils
```

## Accessibility

- Skip link to main content
- `prefers-reduced-motion` disables heavy animations & 3D
- Semantic landmarks and ARIA where needed
