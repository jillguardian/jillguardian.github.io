import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { buildPerson, buildSeo, type SeoInput } from "./seo.ts";

const site = new URL("https://example.github.io");

const page = (overrides: Partial<SeoInput> = {}): SeoInput => ({
  site,
  pathname: "/experience/",
  siteName: "Jane Doe",
  title: "Experience · Jane Doe",
  description: "My work history.",
  image: { path: "/assets/img/portrait.jpg", alt: "Portrait of Jane Doe" },
  indexable: true,
  ...overrides,
});

describe("buildSeo", () => {
  it("points the canonical link at the page's own address", () => {
    assert.equal(
      buildSeo(page()).canonicalUrl,
      "https://example.github.io/experience/",
    );
  });

  it("gives the home page the site root as its address", () => {
    assert.equal(
      buildSeo(page({ pathname: "/" })).canonicalUrl,
      "https://example.github.io/",
    );
  });

  it("describes the page for link previews", () => {
    const { openGraph } = buildSeo(page());
    assert.equal(openGraph["og:title"], "Experience · Jane Doe");
    assert.equal(openGraph["og:description"], "My work history.");
    assert.equal(openGraph["og:url"], "https://example.github.io/experience/");
    assert.equal(openGraph["og:site_name"], "Jane Doe");
  });

  it("uses an absolute address for the preview image", () => {
    const { openGraph, twitter } = buildSeo(page());
    const expected = "https://example.github.io/assets/img/portrait.jpg";
    assert.equal(openGraph["og:image"], expected);
    assert.equal(twitter["twitter:image"], expected);
    assert.equal(openGraph["og:image:alt"], "Portrait of Jane Doe");
  });

  it("asks for a small card, because the image is square", () => {
    assert.equal(buildSeo(page()).twitter["twitter:card"], "summary");
  });

  it("keeps a page out of search results and drops its address when it is not indexable", () => {
    const seo = buildSeo(page({ pathname: "/404.html", indexable: false }));
    assert.equal(seo.noindex, true);
    assert.equal(seo.canonicalUrl, null);
    assert.equal("og:url" in seo.openGraph, false);
  });

  it("lets an indexable page be found", () => {
    assert.equal(buildSeo(page()).noindex, false);
  });
});

describe("buildPerson", () => {
  it("describes the person with absolute addresses", () => {
    assert.deepEqual(
      buildPerson({
        site,
        name: "Jane Doe",
        jobTitle: "Developer",
        imagePath: "/assets/img/portrait.jpg",
        profiles: ["https://github.com/jane"],
      }),
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Jane Doe",
        url: "https://example.github.io/",
        jobTitle: "Developer",
        image: "https://example.github.io/assets/img/portrait.jpg",
        sameAs: ["https://github.com/jane"],
      },
    );
  });
});
