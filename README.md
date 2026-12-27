# Sebastian Lazarte portfolio

The source for [szae444.github.io](https://szae444.github.io), a static Next.js portfolio.

## Local development

```bash
npm ci
npm run dev
```

Run `npm run lint` and `npm run build` before publishing. The build exports static files to `out/`; the GitHub Actions workflow deploys them to GitHub Pages when `master` changes.

## Project structure

- `src/data/content.ts` holds the portfolio copy, projects, links, and profile details.
- `src/app/page.tsx` lays out the page sections.
- `src/components/minimal/` holds the interactive navigation, project details, and copy control.
- `src/app/globals.css` holds the light and dark design tokens and responsive styles.

The visual language adapts [bryl-minimal-design](https://github.com/bryllim/bryl-minimal-design) for this portfolio.
