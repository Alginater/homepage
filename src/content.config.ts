// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()),
    sources: z.array(z.object({ label: z.string(), url: z.url() })),
    thumbnail: z.object({
      image: image(),
      alt: z.string(),
    }).optional(),
  }),
});
const tech = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tech' }),
  schema: z.object({ name: z.string(), category: z.string(), level: z.string() }),
});
export const collections = { works, tech };
