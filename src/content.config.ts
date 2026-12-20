import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ base: './src/content/works', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    language: z.enum(['en', 'cs']),
    year: z.number().optional(),
    category: z.string().optional(),
    technique: z.string().optional(),
    dimensions: z.string().optional(),
    image: z.string(),
    featured: z.boolean().default(false),
  })
});

const exhibitions = defineCollection({
  loader: glob({ base: './src/content/exhibitions', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    language: z.enum(['en', 'cs']),
    venue: z.string().optional(),
    location: z.string().optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    image: z.string().optional(),
  })
});

const curatorialProjects = defineCollection({
  loader: glob({ base: './src/content/curatorial-projects', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    language: z.enum(['en', 'cs']),
    venue: z.string().optional(),
    location: z.string().optional(),
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    image: z.string().optional(),
    artists: z.string().optional(),
    website: z.string().optional(),
  })
});

export const collections = {
  works,
  exhibitions,
  curatorialProjects
};