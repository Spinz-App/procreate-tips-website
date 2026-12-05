import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const tips = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/tips' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    readTime: z.string(),
    level: z.enum(['Beginner', 'Intermediate', 'All levels']),
    accent: z.string().default('#ffc46b'),
    featured: z.boolean().default(false)
  })
});

export const collections = { tips };
