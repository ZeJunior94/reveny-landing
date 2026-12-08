import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tag: z.string().default('E-mail marketing'),
    cover: z.string().optional(),
    coverAlt: z.string().default(''),
    draft: z.boolean().default(false),
    // checklist "Antes de enviar" no fim do post (posts que ensinam a montar um e-mail)
    checklist: z.boolean().default(false),
  }),
});

export const collections = { blog };
