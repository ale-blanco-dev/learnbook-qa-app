import { getCollection, type CollectionEntry } from 'astro:content';

export type Guia = CollectionEntry<'guias'>;

export const guiasPublicadas = async (lang: 'es' | 'en' = 'es') =>
  (await getCollection('guias', (g) => g.data.lang === lang)).sort((a, b) => a.data.orden - b.data.orden);
export const slugDe = (g: Guia) => g.id.split('/').at(-1)!;
export const rutaDe = (g: Guia) => `/guias/${g.data.tema}/${slugDe(g)}`;
export const minutosDe = (g: Guia) => Math.max(1, Math.round((g.body ?? '').split(/\s+/).length / 200));
export const fecha = (d: Date) =>
  d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export const casosPublicados = async (lang: 'es' | 'en' = 'es') =>
  (await getCollection('casos', (c) => c.data.lang === lang))
    .sort((a, b) => a.data.orden - b.data.orden)
    .map((c) => ({ ...c, slug: c.id.split('/').at(-1)!, ruta: `/casos/${c.id.split('/').at(-1)}` }));
