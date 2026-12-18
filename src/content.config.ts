import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(60),
    slug: z.string().regex(/^[a-z0-9-]+$/),
    description: z.string().min(140).max(160),
    pubDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    updatedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    author: z.string().default('TIMBERVIK Engineering Team'),
    category: z.enum([
      'Compliance & Power Selection',
      'Biomass & Pellet Engineering',
      'Waste Wood & Recycling',
      'Forestry & Plantation Clearing',
      'Animal Bedding Production',
      'Export Logistics & Dealers',
    ]),
    targetSeries: z.array(
      z.enum([
        'tv-ps',
        'tv-sr',
        'tv-dc',
        'tv-pc',
        'tv-bc',
        'tv-pto',
        'tv-wc',
        'tv-ws',
        'tv-mc',
        'auxiliaries',
      ])
    ).min(1),
    marketTier: z.string(),
    heroImage: z.string().startsWith('/images/'),
    heroAlt: z.string().min(15),
    readingTime: z.string(),
    keywords: z.array(z.string()).min(3),
    geoSummary: z.string().min(180).max(460),
    faq: z.array(
      z.object({
        question: z.string().min(15),
        answer: z.string().min(40),
      })
    ).min(4).max(5),
  }),
});

export const collections = { blog };
