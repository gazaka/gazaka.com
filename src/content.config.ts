import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    summary: z.string().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const link = z.object({ label: z.string(), url: z.string() });

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      tagline: z.string(),
      status: z.enum(['live', 'in progress', 'paused', 'archived']),
      stack: z.array(z.string()),
      order: z.number().default(99),
      hidden: z.boolean().default(false),
      /** Shown on the homepage as well as /projects. */
      featured: z.boolean().default(false),
      /** The project's own colour. Must reach 4.5:1 on --bg. */
      accent: z.string().regex(/^#[0-9a-f]{6}$/i).default('#c8a35f'),
      /** One sentence each. These three answer: what, why it was hard, what stuck. */
      built: z.string().optional(),
      solved: z.string().optional(),
      learned: z.string().optional(),
      links: z.array(link).default([]),
      /** The first image is the cover. */
      images: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      /** For projects with nothing to screenshot: a drawn plate instead. */
      diagram: z.enum(['media-flow', 'playbook']).optional(),
    }),
});

const workshop = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/workshop' }),
  schema: ({ image }) => z.object({
    name: z.string(),
    tagline: z.string(),
    kind: z.enum(['toy', 'prototype', 'experiment', 'tool']),
    status: z.enum(['playable', 'tinkering', 'shelved']),
    date: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    /** Name of a component in src/components/toys/ to run on the page. */
    toy: z.string().optional(),
    /** A complete game in one HTML file, kept in public/play/. */
    play: z.object({ src: z.string().regex(/^\/play\/[\w-]+\.html$/), poster: image(), alt: z.string() }).optional(),
    /** Keeps it at the front of the bench. */
    pinned: z.boolean().default(false),
    hidden: z.boolean().default(false),
  }),
});

export const collections = { blog, projects, workshop };
