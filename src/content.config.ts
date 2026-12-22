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
    imageAlt: z.string().optional(),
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
    imageAlt: z.string().optional(),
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
    summary: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    gallery: z.array(z.object({
      image: z.string(),
      caption: z.string().optional(),
      alt: z.string().optional()
    })).default([]),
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
    summary: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    imageCaption: z.string().optional(),
    gallery: z.array(z.object({
      image: z.string(),
      caption: z.string().optional(),
      alt: z.string().optional()
    })).default([]),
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


const settings = defineCollection({
  loader: glob({ base: './src/content/settings', pattern: '**/*.md' }),
  schema: z.object({
    language: z.enum(['en', 'cs']),
    exhibitionsPerPage: z.number().int().min(1).default(10),
    curatorialProjectsPerPage: z.number().int().min(1).default(10),
    timelineVisibility: z.enum(['always', 'multiple-pages', 'never']).default('multiple-pages'),
    brandName: z.string().default(''),
    brandDescriptor: z.string().default(''),
    seoDescription: z.string().default(''),
    navWorks: z.string().default(''),
    navExhibitions: z.string().default(''),
    navCuratorialProjects: z.string().default(''),
    navAbout: z.string().default(''),
    navContact: z.string().default(''),
    navPrivacy: z.string().default(''),
    menuOpen: z.string().default(''),
    menuClose: z.string().default(''),
    navLabel: z.string().default(''),
    languageSwitchLabel: z.string().default(''),
    footerCopyright: z.string().default(''),
    footerAttribution: z.string().default(''),
    homeEyebrow: z.string().default(''),
    homeTitle: z.string().default(''),
    homeIntro: z.string().default(''),
    homeWorksHeading: z.string().default(''),
    homeExhibitionsHeading: z.string().default(''),
    homeCuratorialHeading: z.string().default(''),
    homeWorksLink: z.string().default(''),
    homeExhibitionsLink: z.string().default(''),
    homeCuratorialLink: z.string().default(''),
    worksEyebrow: z.string().default(''),
    worksDescription: z.string().default(''),
    worksEmpty: z.string().default(''),
    themesEyebrow: z.string().default(''),
    themesFilterLabel: z.string().default(''),
    themesAllLabel: z.string().default(''),
    themesEmpty: z.string().default(''),
    themesBack: z.string().default(''),
    exhibitionsEyebrow: z.string().default(''),
    exhibitionsDescription: z.string().default(''),
    exhibitionsEmpty: z.string().default(''),
    exhibitionsViewLabel: z.string().default(''),
    curatorialEyebrow: z.string().default(''),
    curatorialDescription: z.string().default(''),
    curatorialEmpty: z.string().default(''),
    curatorialArtistsLabel: z.string().default(''),
    curatorialWebsiteLabel: z.string().default(''),
    curatorialBack: z.string().default(''),
    artworkEyebrow: z.string().default(''),
    artworkMoreFromCollection: z.string().default(''),
    artworkNavigationLabel: z.string().default(''),
    artworkCategoryLabel: z.string().default(''),
    artworkTechniqueLabel: z.string().default(''),
    artworkDimensionsLabel: z.string().default(''),
    artworkThemesLabel: z.string().default(''),
    artworkBack: z.string().default(''),
    artworkPrevious: z.string().default(''),
    artworkNext: z.string().default(''),
    artworkClose: z.string().default(''),
    artworkEnlarge: z.string().default(''),
    themesExploreLink: z.string().default(''),
  })
});

export const collections = {
  works,
  themes,
  exhibitions,
  curatorialProjects,
  pages,
  settings
};