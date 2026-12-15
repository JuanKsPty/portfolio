export const LOCALES = ['es', 'en'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALE_LABELS: Record<Locale, string> = {
  es: 'Español',
  en: 'English',
};

/** Subetiquetas de idioma a secas: apuntamos a todo lector de español o
 *  inglés, no sólo a es-PA. */
export const HREFLANG: Record<Locale, string> = { es: 'es', en: 'en' };

/** Los PDF viven en Google Drive, no en el repo: estas rutas son
 *  redirecciones de vercel.json al archivo de cada idioma. Para cambiar
 *  el CV se reemplaza el archivo en Drive («Administrar versiones»); si
 *  el enlace cambia, se corrige en vercel.json. En `astro dev` no hay
 *  redirección y el botón da 404: solo resuelve desplegado. */
export const CV_PATH: Record<Locale, string> = {
  es: '/cv/juan-castillo-cv-es.pdf',
  en: '/cv/juan-castillo-cv-en.pdf',
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Formatea una cifra en la convención del locale: el español escribe
 *  59,96 y 14.489; el inglés 59.96 y 14,489. Los números viven como
 *  datos y se formatean aquí, nunca incrustados en cadenas de prosa,
 *  porque si no la página en inglés termina con comas decimales. */
export function formatNumber(
  value: number,
  locale: Locale,
  options?: Intl.NumberFormatOptions,
): string {
  return new Intl.NumberFormat(locale === 'es' ? 'es-PA' : 'en-US', options).format(value);
}
