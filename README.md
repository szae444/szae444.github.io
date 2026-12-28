# Sebastian Lazarte portfolio

Source for [szae444.github.io](https://szae444.github.io), a static Next.js portfolio.

## Local development

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js. Before publishing, run `npm run lint`, `npm run build`, and `npm run smoke` while the dev server is running at `http://localhost:3200`. GitHub Actions exports the site to `out/` and deploys to GitHub Pages when `master` changes.

## Structure

- `src/data/portfolio.ts`: profile, projects, writing, links, and page content.
- `src/data/githubActivity.ts`: dated GitHub contribution snapshot.
- `src/data/brandAssets.ts` and `public/brands/`: locally served technology and organization marks.
- `public/work/*-landing.jpg` and two local PNG captures: mobile opening imagery used by the project gallery.
- `src/app/`: the homepage and 13 interior routes.
- `src/components/monograph/`: shared shell and interactive components.
- `src/app/globals.css`: design tokens, layout, motion, and responsive styles.
- `scripts/smoke.mjs`: browser checks for routes and key interactions.
- `scripts/capture-projects.mjs`: recaptures the public project opening screens at 440 × 956, 3× scale.

The design draws on the layout language of [Bryl Minimal Design](https://github.com/bryllim/bryl-minimal-design) and the expressive typography and motion of [Topeh Creates](https://topehcreates.com/). Content and imagery are Sebastian's own. Legacy `/certifications/` and `/recommendations/` URLs now show milestones and public proof of work; no certificates or testimonials are implied.
