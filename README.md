# jillguardian.github.io

Source of [jillguardian.github.io](https://jillguardian.github.io), the resume site of Angela Guardian. It is a small static site built with [Astro](https://astro.build), with the content kept in YAML and Markdown.

## Pages

- **About:** photo, bio, location and time, and links.
- **Projects:** things I've built.
- **Experience:** full work history, education and skills, with a link to the short PDF resume.
- **Activity:** GitHub numbers and recently updated repositories, fetched when the site is built.

## Run it locally

Needs Node.js 24.

```bash
npm ci
npm run dev        # http://localhost:4321
```

Other commands:

| Command               | What it does                                                  |
| --------------------- | ------------------------------------------------------------- |
| `npm run build`       | Build the site into `dist/`.                                  |
| `npm run preview`     | Serve the built site.                                         |
| `npm run format`      | Format everything with Prettier.                              |
| `npm run lint:format` | Check formatting (CI runs this).                              |
| `npm run test:a11y`   | Run axe on every page. Serve the built site first, see below. |

```bash
npm run build && npm run preview   # terminal 1
npm run test:a11y                  # terminal 2
```

## Change the content

| To change                 | Edit                                           |
| ------------------------- | ---------------------------------------------- |
| Work history, education   | `src/data/cv.yml`                              |
| Short PDF resume          | `public/assets/pdf/angela-guardian-resume.pdf` |
| About text and subtitle   | `src/content/about.md`                         |
| Projects                  | `src/content/projects/*.md`                    |
| GitHub and LinkedIn names | `src/data/socials.yml`                         |
| Repositories on Activity  | `src/data/repositories.yml`                    |

More in [docs/maintenance.md](docs/maintenance.md). How the site is put together is in [docs/architecture.md](docs/architecture.md). How changes get merged (pull requests, commits, checks) is in [docs/conventions.md](docs/conventions.md).

## Deploy

Every push to `main` builds the site and publishes it with GitHub Pages. It also rebuilds once a day, so the GitHub numbers stay current. Pull requests only build and check.

## License

[MIT](LICENSE). The site started from the [al-folio](https://github.com/alshedivat/al-folio) template, which the license covers; the current code is a rewrite.
