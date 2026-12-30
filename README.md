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
| `data/profile.ts` | Name, school, bio, certifications, email, GitHub, LinkedIn, Devpost |
| `data/projects.ts` | Projects, categories, architecture, outcomes, links |
| `data/cybersmart.ts` | CyberSmart Youth and its practice messages |
| `data/extracurriculars.ts` | Competitions, FBLA, debate, Scouts, volunteering, clubs |
| `data/awards.ts` | Awards |
| `data/school.ts` | Pathways and coursework |
| `data/skills.ts` | Skills and the work that shows each one |
| `data/writing.ts` | Featured article |
| `data/interests.ts` | Interest wall |

Links that are not public yet are set to `null`. Replace `null` with a URL and the button appears:

- `liveUrl`, `repoUrl`, `devpostUrl`, and `videoUrl` on each project
- `preview` on each project: a picture in `public/previews` and the page to run in the frame
- `url` on each certification in `data/profile.ts`: a web address, or a file in `public/certificates`
- `link` on each award and extracurricular, for write-ups and certificates

## How it is built

Next.js (App Router), TypeScript, Tailwind CSS v4, Framer Motion, and React Three Fiber.

- `components/hero`: the hero surface. It uses WebGL on capable desktops and an SVG version on phones, low-power devices, and for visitors who prefer reduced motion.
- `components/layout`: header, footer, and the command palette (`Cmd+K` or `Ctrl+K`).
- `components/projects`, `components/cybersmart`, `components/writing`, `components/skills`, `components/journey`, `components/sections`: one folder per part of the page.
- `components/ui/ProductFrame.tsx`: the browser frame that runs a demo, plays a video, or shows the article. Pictures are in `public/previews`.
- `lib/sound.ts`: the optional sound effects, off by default.

© 2026 Palash Jakhotia
