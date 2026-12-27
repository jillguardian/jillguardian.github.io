# Architecture

A static site: Astro turns the pages, Markdown and YAML into plain HTML at build time. There is no server and no client framework. Small scripts handle the mobile menu, the theme toggle, the clock, and nothing else.

## Layout of the repo

| Path                     | Purpose                                                                                              |
| ------------------------ | ---------------------------------------------------------------------------------------------------- |
| `src/pages`              | One file per page. `index` (About), `cv` (Experience), `projects`, `repositories` (Activity), `404`. |
| `src/layouts/Base.astro` | The shell: header, menu, theme toggle, footer.                                                       |
| `src/components`         | `Clock`, `Icon`, `SectionLinks`.                                                                     |
| `src/content`            | Markdown with front matter: the About text and one file per project.                                 |
| `src/data`               | YAML: the CV (`cv.yml`), social names, and the repositories to show.                                 |
| `src/lib`                | `data.ts` reads the YAML. `github.ts` calls the GitHub API.                                          |
| `src/styles/global.css`  | All the CSS, with variables for colours and a dark theme.                                            |
| `public`                 | Copied as is: portrait, project image, PDF resume, `robots.txt`.                                     |
| `scripts/axe-check.mjs`  | Accessibility check run in CI.                                                                       |

## How the pieces fit

- **Content, not code, changes most often.** Pages read the YAML and Markdown, so editing a role or a paragraph needs no template change.
- **GitHub data is fetched at build time** (`src/lib/github.ts`) and written into the HTML. Visitors never call the API. The numbers are as fresh as the last build, which the daily workflow keeps within a day. A CI build fails if GitHub's data is missing, so an empty Activity page is never published.
- **Theme:** colours are CSS variables. The page follows the browser setting. The header button stores Light or Dark in `localStorage`, and a small script in the page head applies it before the first paint.
- **Without JavaScript** the menu is a visible list, the clock shows only the time zone, and the theme follows the browser.

## Deploy

`.github/workflows/deploy.yml` builds on every push and pull request, and on a daily schedule. On `main` and on the schedule it uploads `dist/` and publishes it with GitHub Pages. See [maintenance.md](maintenance.md).

Decisions are recorded in [decisions/](decisions/).
