import { getCollection, type CollectionEntry } from 'astro:content';

export type Guia = CollectionEntry<'guias'>;

export const guiasPublicadas = (lang: 'es' | 'en' = 'es') => getCollection('guias', (g) => g.data.lang === lang);
export const slugDe = (g: Guia) => g.id.split('/').at(-1)!;
export const rutaDe = (g: Guia) => `/guias/${g.data.tema}/${slugDe(g)}`;
export const minutosDe = (g: Guia) => Math.max(1, Math.round((g.body ?? '').split(/\s+/).length / 200));
export const fecha = (d: Date) =>
  d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
