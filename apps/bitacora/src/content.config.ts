import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const library = defineCollection({
	loader: glob({
		base: './src/content/documentacion',
		pattern: '**/*.{md,mdx}',
	}),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date().optional(),
		order: z.number().int().nonnegative().optional(),
		summary: z.string().optional(),
		tags: z.array(z.string()).optional(),
		status: z.enum(['publicado', 'published', 'draft', 'deprecated']).optional(),
		coleccion: z.string().optional(),
	}),
});

export const collections = { library };
