# 1. Use Astro instead of the al-folio template

Date: 2026-12-27

## Context

The site started from al-folio, a Jekyll template for academics. It kept getting in the way:

- Text was trimmed to fit the CV layout, and dates showed only years.
- Layouts and styles live in gems, so small changes needed overrides of files the theme owns.
- Academic features (blog, publications, teaching) had to be removed.
- A heavy stack (Ruby, Jekyll, Tailwind, ImageMagick) for a few pages of text and one photo.

## Decision

Rebuild the site with Astro and plain CSS, with the content still in YAML and Markdown. The page addresses stay the same.

Considered: Jekyll with our own layouts (still Ruby and Jekyll), Eleventy, and hand-written HTML (no components, so every layout change is repeated by hand).

## Consequences

- Full control of layout and style, and a much smaller stack (two runtime dependencies).
- The GitHub numbers are fetched at build time, so the site rebuilds daily to keep them fresh.
- There is no theme to upgrade, but also no theme features: everything the site does is code in this repo.
- The al-folio history stays in git, but none of its files are used.
