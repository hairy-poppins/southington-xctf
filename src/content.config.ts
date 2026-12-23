import { defineCollection, z } from 'astro:content';

const coaches = defineCollection({
  type: 'content',
  schema: z.object({
    name: z.string(),
    role: z.string(),
    order: z.number().int().positive().optional(),
    photo: z.string().optional(),
    photo_alt: z.string().optional(),
    email: z.string().email().optional(),
    bio: z.string().optional(),
  }),
});

export const collections = { coaches };
