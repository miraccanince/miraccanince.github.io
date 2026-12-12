import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    context: z.string(),
    stack: z.array(z.string()),
    order: z.number(),
    kind: z.enum(['project', 'experience']).default('project'),
    tags: z.array(z.enum(['Agentic AI', 'Generative AI', 'Machine Learning'])).default([]),
    org: z.string().optional(),
    inProgress: z.boolean().default(false),
    cover: z.string().optional(),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { work };
