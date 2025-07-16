import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

// Keep only essential collections for demonstrating MDX components
const notesCollection = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/notes" }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      aliases: z.array(z.string()).optional(),
      startDate: z.coerce.date(),
      updated: z.coerce.date(),
      type: z.literal("note"),
      topics: z.array(z.string()).optional(),
      growthStage: z.string(),
      draft: z.boolean().optional(),
      toc: z.boolean().optional(),
    }),
});

const essaysCollection = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/essays" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      updated: z.coerce.date(),
      startDate: z.coerce.date(),
      type: z.literal("essay"),
      cover: image().optional(), // Make cover optional for simplified demos
      topics: z.array(z.string()).optional(),
      growthStage: z.string(),
      featured: z.boolean().optional(),
      draft: z.boolean().optional(),
      toc: z.boolean().optional(),
      aliases: z.array(z.string()).optional(),
    }),
});

// Simple demo collection for showcasing MDX components
const demoCollection = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/demo" }),
  schema: () =>
    z.object({
      title: z.string(),
      description: z.string(),
      updated: z.coerce.date(),
      startDate: z.coerce.date(),
      type: z.literal("demo"),
      growthStage: z.string().default("evergreen"),
      draft: z.boolean().optional(),
    }),
});

// This key should match your collection directory name in "src/content"
export const collections = {
  notes: notesCollection,
  essays: essaysCollection,
  demo: demoCollection,
};
