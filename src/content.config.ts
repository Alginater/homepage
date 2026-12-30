// src/content.config.ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const achievements = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/achievements' }),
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
export const collections = { achievements };
