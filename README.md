# Akansh Tiwary — Portfolio (`Engineering in Motion`)

Personal engineering portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Motion**.

## Stack & Trade-offs

- **React 19 + TypeScript + Vite**: Fast local iteration, strict type safety for centralized portfolio data, and lightweight static bundle output (`dist/`).
- **Tailwind CSS v4 (`@tailwindcss/vite`)**: Utility-first styling with design tokens in `src/index.css` (`#0C0C0C` obsidian, `#F1EFE7` off-white, `#C5F946` electric lime).
- **Motion (`motion/react`)**: Selective GPU-composited (`transform`/`opacity`) animations wrapped in `<MotionConfig reducedMotion="user">` so `prefers-reduced-motion` is respected automatically.
- **Static Deployment Ready**: Includes `vercel.json` SPA rewrites and cache headers; works out of the box on Vercel, Netlify, or Cloudflare Pages with zero backend dependencies.

## Local Development

```bash
npm install
npm run dev
```

## Type Check, Lint & Production Build

```bash
npm run lint
npm run build
npm run preview
```

## Updating Content

All personal info, skills, case studies, architecture diagrams, timeline items, and certificates live in a single typed file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

To add a new project case study, append an entry to `PROJECTS` in `src/data/portfolio.ts` and add its `/projects/<slug>` URL to `public/sitemap.xml`.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` automatically handles client-side route rewrites (`/projects/:slug`, `/resume`).
