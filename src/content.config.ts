import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const about = defineCollection({
  loader: glob({ pattern: "about.md", base: "./src/content" }),
  schema: z.object({ subtitle: z.string() }),
});

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    img: z.string().transform((path) => path.replace(/^\//, "")),
    redirect: z.string().url(),
    importance: z.number().default(99),
  }),
});

export const collections = { about, projects };
