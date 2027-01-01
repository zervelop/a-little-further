import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { AUTHORS } from './utils/site';

const post = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/post' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.enum(AUTHORS),
    tags: z.array(z.string()).default([]),
    public: z.boolean().default(true),
    archived: z.boolean().default(false),
  }),
});

export const collections = { post };
