# Palash Jakhotia

Personal portfolio of Palash Jakhotia: projects, economics research, leadership, and writing.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Before pushing, run `npm run lint` and `npm run build`.

## Deploy on Vercel

[Import this repository into Vercel](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fpxjakh%2Fpalash-portfolio-website) and press Deploy. No settings or environment variables are needed. If the site uses a custom domain that Vercel does not report as the production URL, set `NEXT_PUBLIC_SITE_URL` to it.

## Edit the content

All copy lives in `data/`. Components never need to change for a content update.

| File | What it holds |
| --- | --- |
| `data/profile.ts` | Name, school, bio, roles, email, GitHub, LinkedIn |
| `data/projects.ts` | Projects, categories, architecture, outcomes, links |
| `data/experience.ts` | Leadership, competitions, honors, clubs |
| `data/writing.ts` | Featured article and equity research |
| `data/interests.ts` | Interest wall |

Links that are not public yet are set to `null`. Replace `null` with a URL and the button appears:

- `liveUrl` and `repoUrl` on each project
- `url` on the featured article

## How it is built

Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, React Three Fiber, and Recharts.

- `components/hero`: the hero surface. It uses WebGL on capable desktops and an SVG version on phones, low-power devices, and for visitors who prefer reduced motion.
- `components/layout`: header, footer, and the command palette (`Cmd+K` or `Ctrl+K`).
- `components/projects`, `components/experience`, `components/writing`, `components/sections`: one folder per part of the page.
- `lib/compute-market.ts`: the simplified model behind the ghost compute charts. Its numbers are illustrative, not market data.

© 2026 Palash Jakhotia
