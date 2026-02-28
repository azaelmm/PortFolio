import { defineCollection, z } from 'astro:content';

const proyectos = defineCollection({
    type: 'content',
    schema: z.object({
        title: z.string(),
        description: z.string(),
        tags: z.array(z.string()),
        repository: z.string().url(),
    }),
});

export const collections = { proyectos };