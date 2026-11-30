# Israel Nicodemus (`@izzytech254`) — Portfolio Setup & Content Guide

## Folder Structure

- `data/portfolio.ts` — **Single source of truth** for all bio copy, stats, events (`title`, `place`, `date`, `coverImage`, `photos[]`), fallback GitHub projects, journey milestones, Zindi/Kaggle competitions, skills, FAQs, and social links.
- `public/images/` — Local image folder where your Instagram event photos and journey photos live.
- `app/api/github/route.ts` — Live GitHub API proxy for `github.com/izzytech254` with graceful fallback.
- `components/` — Modular motion & 3D components (`PageLoader`, `Navbar`, `HeroSection`, `AboutSection`, `MarqueeBand`, `StatsSection`, `FlyThroughGallery`, `GalleryScene3D`, `ProjectsSection`, `JourneySection`, `CompetitionsSection`, `SkillsSection`, `FaqSection`, `ContactSection`, `EventLightbox`, `FilmGrainAndCursor`).

## Install & Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy on Vercel

1. Push this repository to GitHub (`github.com/izzytech254/...`).
2. Import the repository in [vercel.com](https://vercel.com) (Framework Preset: **Next.js**).
3. Keep default build command (`npm run build`) and click **Deploy**. No environment variables are required.

## Content & Photo Replacement Checklist

- [ ] Drop your real Instagram event and journey photos into `public/images/`.
- [ ] Update `PORTFOLIO_DATA.events` (`title`, `place`, `date`, `coverImage`, `photos[]`, `description`) in `data/portfolio.ts`.
- [ ] Update `PORTFOLIO_DATA.hero.collage` image paths in `data/portfolio.ts`.
- [ ] Update `PORTFOLIO_DATA.stats.items` with your latest Zindi, Kaggle, GitHub, and event counts.
- [ ] Update `PORTFOLIO_DATA.competitions.items` with your real Zindi/Kaggle challenge titles, ranks, and metrics.
- [ ] Verify `PORTFOLIO_DATA.profile.email` and social links (`GitHub`, `Instagram`, `X`).
