import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CLAVES } from './temas';

const guias = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/guias' }),
  schema: z.object({
    titulo: z.string(),
    resumen: z.string(),
    tema: z.enum(CLAVES),
    nivel: z.enum(['Mid', 'Senior']),
    orden: z.number(),
    revisado: z.coerce.date(),
    lang: z.enum(['es', 'en']).default('es'),
    lab: z.object({ titulo: z.string(), ruta: z.string() }).optional(),
  }),
});

export const collections = { guias };
