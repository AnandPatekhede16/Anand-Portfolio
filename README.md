# Anand Patekhede — Developer Portfolio

Modern, cosmic dark developer portfolio built with **React 19**, **Vite 6**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment (Vercel — Recommended)

1. Push this repository to GitHub.
2. Import the repository on [Vercel](https://vercel.com).
3. Framework Preset: **Vite** (`npm run build`, output directory `dist`).
4. `vercel.json` is pre-configured with immutable caching headers for `/videos/*` and `/images/*`.

## Assets

- `public/videos/hero-cosmic-nebula.webm` (0.55 MB) & `.mp4` (1.19 MB) — Hero background loop.
- `public/videos/section-earth-eclipse.webm` (1.85 MB) & `.mp4` (2.55 MB) — Contact section ambient backdrop (auto-pauses when offscreen).
- `public/images/*-poster.jpg` — Lightweight static fallback frames for instant first paint and reduced-motion accessibility.
