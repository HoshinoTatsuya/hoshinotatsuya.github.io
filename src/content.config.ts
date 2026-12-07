import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per article in src/content/blog. `draft: true` keeps it out of the build.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    // The npm package the article is about, e.g. "@hoshinotatsuya/net-guard".
    package: z.string().optional(),
    repo: z.string().url().optional(),
    tags: z.array(z.string()).max(4).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
