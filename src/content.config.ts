import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { defineCollection } from 'astro:content';

const cover = (image: any) =>
  z.object({
    // photo: one picture edge to edge · screens: phone screens in a row · sketches: line drawings on a light ground
    kind: z.enum(['photo', 'screens', 'sketches']),
    images: z.array(image()).min(1),
    alt: z.string(),
  });

/** The case studies. Each file is a page at /work/<file name>/ and a row on the home page. */
const work = defineCollection({
  loader: glob({ pattern: '*.mdx', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      line: z.string(), // short, for the board on the home page and the “Next” band
      summary: z.string(), // one or two sentences, for the home row, the top of the page and search results
      year: z.string(),
      role: z.string(),
      now: z.string(), // where it stands today
      facts: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      links: z.array(z.object({ text: z.string(), href: z.url() })).default([]),
      ground: z.string(), // the project's colour
      dark: z.boolean().default(false), // dark text on that colour
      toy: z.enum(['giro', 'limpa', 'deadright', 'timer']).optional(),
      cover: cover(image),
    }),
});

/** Smaller projects. With a picture they are tiles, without one they are lines in the list under them. */
const more = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/more' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      name: z.string(),
      line: z.string(),
      year: z.string().optional(),
      credit: z.string().optional(),
      picture: image().optional(),
      alt: z.string().default(''),
      link: z.url().optional(), // makes the name a link, to Behance for example
    }),
});

export const collections = { work, more };
