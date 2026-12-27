# Maintenance

## Update the resume

1. Edit `src/data/cv.yml` (the full text shown on the Experience page).
2. Update the short PDF at `public/assets/pdf/angela-guardian-resume.pdf` so it matches. The About page's "Resume" link and the Experience page's "Download my resume" link both point to it.
3. Keep private details out of the PDF and the YAML: no phone number or personal email.
4. Quote any text that contains a colon followed by a space, for example `"Supervise documentation: releases, reviews"`. Unquoted, it is read as a key and value and the page shows "[object Object]".

## Other content

- **About text and subtitle:** `src/content/about.md`.
- **A project:** add a Markdown file in `src/content/projects/` (`title`, `description`, `img`, `redirect`, `importance`). Put the image in `public/assets/img/`. It is decorative, because the card title already names the project.
- **Repositories on Activity:** list them in `src/data/repositories.yml` as `owner/name`.

## GitHub numbers on the Activity page

- They are fetched when the site builds, so they change only when it rebuilds. The `Deploy site` workflow rebuilds daily and on every push to `main`.
- GitHub pauses scheduled workflows after 60 days with no repository activity. If the numbers go stale, open the Actions tab and re-enable the workflow, or push a small change.
- Locally there is no token: the commit count is hidden and the API allows 60 requests an hour. When it is used up, the Activity page shows less data until the hour passes. To see everything locally, run `GITHUB_TOKEN=<a token with no scopes> npm run dev`.
- In CI the build fails if the data is missing. Re-run the job if GitHub had an outage.
- The commit count includes public contributions only, so it is lower than the number you see on GitHub while logged in.

## Deploy settings

GitHub Pages publishes from GitHub Actions (Settings, Pages, Source). The `deploy` job builds, and the `publish` job uploads the result.

## Dependencies

Dependabot opens weekly PRs for npm packages and for GitHub Actions. `npm audit` reports a few build-time issues that come through Astro's SVG tooling. They do not reach the published site. Do not run `npm audit fix --force`, because that changes Astro itself.

## Link previews and search

Every page gets a canonical link, Open Graph and Twitter tags, built in `src/lib/seo.ts` and rendered by `Base.astro`. The title and description come from each page's `Base` props, so give every new page its own.

- The preview image is the portrait. It is square, so the Twitter card type is `summary`.
- The 404 page passes `indexable={false}`: it gets `noindex` and no canonical link.
- The About page adds a `Person` entry (name, job title, photo, GitHub and LinkedIn). It reads the profile names from `src/data/socials.yml`. Never add an email or phone number to it.
- To see a preview, share a page address in a chat app, or use the card validators of the social networks. Platforms cache previews for days.

## Tests

`npm test` runs the unit tests in `src/lib/*.test.ts` with Node's built-in test runner, so there is no test dependency. CI runs them in the `Tests` workflow.

- **Clock** (`clock.test.ts`): the time-difference maths, including half-hour zones, daylight saving, a day boundary and "1 hour" against "hours".
- **GitHub data** (`github.test.ts`): a build fails in CI when GitHub's data is missing, and falls back to empty values locally. If this regresses, an empty Activity page could be published.

Put new logic in `src/lib` and test it there. Logic inside an `.astro` file cannot be imported by tests.

## Accessibility

Run `npm run test:a11y` after a change to the UI, with the built site served (`npm run build && npm run preview`, then in another terminal `npm run test:a11y`). It checks every page in light and dark at three widths and fails on any violation or horizontal scroll.
