import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const works = defineCollection({
  loader: glob({ base: './src/content/works', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    language: z.enum(['en', 'cs']),
    year: z.number().optional(),
    category: z.string().optional(),
    themes: z.array(z.string()).default([]),
    technique: z.string().optional(),
    dimensions: z.string().optional(),
    image: z.string(),
    featured: z.boolean().default(false),
  })
});

const themes = defineCollection({
  loader: glob({ base: './src/content/themes', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    language: z.enum(['en', 'cs']),
    themeKey: z.string(),
    description: z.string().optional(),
    image: z.string().optional(),
    order: z.number().default(0),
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
    promote: z.boolean().default(false),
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
    promote: z.boolean().default(false),
  })
});

const pages = defineCollection({
  loader: glob({ base: './src/content/pages', pattern: '**/*.md' }),
  schema: z.object({
    page: z.enum(['about', 'contact', 'privacy']),
    title: z.string(),
    language: z.enum(['en', 'cs']),
    description: z.string().optional(),
    eyebrow: z.string().optional(),
  })
});

export const collections = {
  works,
  themes,
  exhibitions,
  curatorialProjects,
  pages
};