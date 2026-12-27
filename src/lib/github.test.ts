import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { fetchRepo } from "./github.ts";

const originalFetch = globalThis.fetch;
const originalCi = process.env.CI;
let repoNumber = 0;

// fetchRepo caches by name, so each test uses its own repo to stay independent.
const newRepoName = () => `someone/repo-${repoNumber++}`;

const emptyRepo = (fullName: string) => ({
  name: fullName.split("/")[1],
  url: `https://github.com/${fullName}`,
  description: null,
  language: null,
  stars: null,
  forks: null,
  pushedAt: null,
});

function respondWith(status: number, body: unknown = {}) {
  globalThis.fetch = async () => new Response(JSON.stringify(body), { status });
}

beforeEach(() => {
  delete process.env.CI;
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalCi === undefined) delete process.env.CI;
  else process.env.CI = originalCi;
});

describe("when GitHub data is missing", () => {
  it("fails the build in CI so an empty page is never published", async () => {
    process.env.CI = "true";
    respondWith(403);
    await assert.rejects(fetchRepo(newRepoName()), /GitHub data unavailable/);
  });

  it("fails the build in CI when the request itself fails", async () => {
    process.env.CI = "true";
    globalThis.fetch = async () => {
      throw new Error("network down");
    };
    await assert.rejects(fetchRepo(newRepoName()), /network down/);
  });

  it("falls back to empty values outside CI", async () => {
    respondWith(403);
    const name = newRepoName();
    assert.deepEqual(await fetchRepo(name), emptyRepo(name));
  });

  it("falls back to empty values outside CI when the request fails", async () => {
    globalThis.fetch = async () => {
      throw new Error("network down");
    };
    const name = newRepoName();
    assert.deepEqual(await fetchRepo(name), emptyRepo(name));
  });
});

describe("when GitHub answers", () => {
  it("returns the repository details, in CI too", async () => {
    process.env.CI = "true";
    respondWith(200, {
      name: "pizza-per-inch",
      html_url: "https://github.com/jillguardian/pizza-per-inch",
      description: "Compare pizza prices",
      language: "TypeScript",
      stargazers_count: 3,
      forks_count: 1,
      pushed_at: "2026-12-01T00:00:00Z",
    });
    assert.deepEqual(await fetchRepo(newRepoName()), {
      name: "pizza-per-inch",
      url: "https://github.com/jillguardian/pizza-per-inch",
      description: "Compare pizza prices",
      language: "TypeScript",
      stars: 3,
      forks: 1,
      pushedAt: "2026-12-01T00:00:00Z",
    });
  });
});
