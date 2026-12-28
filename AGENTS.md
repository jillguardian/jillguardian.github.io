# Agent guidelines

Resume site built with Astro 7 and TypeScript, deployed to GitHub Pages. Read [docs/architecture.md](docs/architecture.md) before a structural change and [docs/maintenance.md](docs/maintenance.md) before changing content or the deploy.

## Commands

```bash
npm ci
npm run dev           # dev server on http://localhost:4321
npm run build         # build into dist/
npm test              # unit tests (Node's built-in runner) for src/lib
npm run lint:format   # Prettier check; `npm run format` fixes
npm run test:a11y     # axe on every page; serve the built site first
```

## Where things live

- Pages and layout: `src/pages`, `src/layouts`, `src/components`, `src/styles/global.css` (plain CSS, one file).
- Content: `src/content` (About text, projects) and `src/data` (CV, socials, repositories).
- Loading data and GitHub numbers: `src/lib/data.ts`, `src/lib/github.ts`. The clock maths is in `src/lib/clock.ts`. Tests sit next to the code as `*.test.ts`.
- Static files: `public/` (portrait, project image, PDF resume).
- CI: `.github/workflows`.

## Rules that are easy to miss

- **Quote YAML text that contains `: `** (a colon and a space). Unquoted, it becomes an object and the page shows "[object Object]".
- **GitHub data is fetched at build time.** Without `GITHUB_TOKEN` locally the commit count is hidden and the API allows 60 requests an hour. In CI (`CI` is set) a build fails if the data is missing.
- **The About page "Resume" link is the short PDF.** The Experience page is the full text. Keep them in sync when the resume changes.
- **Keep to the accessibility baseline:** axe reports no problems in light and dark at 1100, 390 and 320 px, and the keyboard order matches the screen. Run `npm run test:a11y` for UI changes.
- **Keep it plain:** text first, no badges, pills or boxes. Follow the existing CSS variables for colours.
- **Do not add dependencies** without a reason. The site has two runtime dependencies (`astro`, `yaml`).
- Private details (phone number, personal email) never go in the site, the PDF or the commits.

## Workflow

The full rules are in [docs/conventions.md](docs/conventions.md). In short:

- Commits and PR titles: `Prefix: Short imperative summary` (Feat, Fix, Refactor, Docs, Test, Upgrade, Chore).
- Every PR references an issue (`Closes #N` or `Refs #N`) in the body.
- Rebase instead of merging. Squash-merge PRs.
