# Akansh Tiwary · [Portfolio](https://myportfolio-sand-tau-14.vercel.app)

A React and TypeScript portfolio with project case studies, interactive request diagrams and a résumé page. It covers FreakyTravellers, 1MinSpeaker and maintenance work on [AryanCodeWizard’s ServiQ](https://github.com/AryanCodeWizard/Serviq).

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173). The site uses Vite, Tailwind CSS and Motion. No environment secrets or backend server are required. Run `npm run build` to create `dist/` and `npm run preview` to inspect the build.

## Edit the site

- [Portfolio data](src/data/portfolio.ts) supplies project descriptions, diagrams and contact links.
- `/projects/:slug` displays a case study. Keep [the sitemap](public/sitemap.xml) in sync with the routes.
- The ServiQ walkthrough simulates the registration email flow in the browser.
- [Vercel rewrites](vercel.json) support direct navigation to client routes.

![FreakyTravellers search screen used in the trip planner case study](public/freaky-hero.jpg)
