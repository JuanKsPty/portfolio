import { DEFAULT_LOCALE, LOCALES, type Locale } from './config';

/**
 * Segmentos de ruta por locale: sin barra inicial ni final, sin prefijo
 * de idioma. Localizar los slugs es opcional — poner el mismo texto en
 * los dos lados deja todos los helpers funcionando igual.
 */
export const ROUTES = {
  home: { es: '', en: '' },
  work: { es: 'proyectos', en: 'work' },
  about: { es: 'sobre-mi', en: 'about' },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof ROUTES;

/** Absoluta al sitio y siempre con barra final, para que coincida con
 *  trailingSlash: 'always' en astro.config.mjs. */
export function localePath(locale: Locale, segments = ''): string {
  const body = segments.replace(/^\/+|\/+$/g, '');
  const parts = [locale === DEFAULT_LOCALE ? null : locale, body || null].filter(Boolean);
  return parts.length === 0 ? '/' : `/${parts.join('/')}/`;
}

export function routePath(locale: Locale, key: RouteKey): string {
  return localePath(locale, ROUTES[key][locale]);
}

/** El objeto de alternates para una ruta estática. */
export function routeAlternates(key: RouteKey): Record<Locale, string> {
  return Object.fromEntries(LOCALES.map((l) => [l, routePath(l, key)])) as Record<Locale, string>;
}

/** La ruta de detalle de un caso de estudio, en un locale dado. */
export function caseStudyPath(locale: Locale, slug: string): string {
  return localePath(locale, `${ROUTES.work[locale]}/${slug}`);
}
