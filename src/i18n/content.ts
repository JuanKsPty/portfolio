import { getCollection, type CollectionEntry } from 'astro:content';

import { LOCALES, type Locale } from './config';

type LocalizedCollection = 'caseStudies' | 'projects';

export type TranslationGroup<C extends LocalizedCollection> = Record<Locale, CollectionEntry<C>>;

/**
 * Carga una colección traducida y afirma que está completa.
 *
 * Lanza en tiempo de build. `getStaticPaths` corre durante el build, así
 * que un throw aquí rompe `astro build` en vez de emitir en silencio un
 * locale que sólo tiene 404. Esa es toda la razón de que esta función
 * exista en lugar de un getCollection() con filtro.
 */
export async function loadTranslationGroups<C extends LocalizedCollection>(
  collection: C,
): Promise<Map<string, TranslationGroup<C>>> {
  const entries = await getCollection(collection);

  if (entries.length === 0) {
    throw new Error(
      `[i18n] la colección "${collection}" está vacía — revisa el base y el pattern del glob().`,
    );
  }

  const partial = new Map<string, Partial<TranslationGroup<C>>>();

  for (const entry of entries) {
    const { lang, translationKey } = entry.data as { lang: Locale; translationKey: string };

    // El id es "<locale>/<archivo>" porque glob() preserva directorios.
    const dir = entry.id.split('/')[0];
    if (dir !== lang) {
      throw new Error(
        `[i18n] ${collection}/${entry.id}: el frontmatter dice lang "${lang}" pero el archivo está en "${dir}/".`,
      );
    }

    const group = partial.get(translationKey) ?? {};
    if (group[lang]) {
      throw new Error(
        `[i18n] ${collection}: dos entradas comparten translationKey "${translationKey}" en "${lang}".`,
      );
    }
    group[lang] = entry;
    partial.set(translationKey, group);
  }

  const complete = new Map<string, TranslationGroup<C>>();

  for (const [key, group] of partial) {
    const missing = LOCALES.filter((l) => !group[l]);
    if (missing.length > 0) {
      throw new Error(
        `[i18n] ${collection}/"${key}" no está traducido a: ${missing.join(', ')}. ` +
          `Se decidió paridad total, así que esto rompe el build en vez de servir una URL vacía.`,
      );
    }
    complete.set(key, group as TranslationGroup<C>);
  }

  return complete;
}

/** Las entradas de un locale, ordenadas por `order`. */
export async function localizedEntries<C extends LocalizedCollection>(
  collection: C,
  locale: Locale,
): Promise<Array<CollectionEntry<C>>> {
  const groups = await loadTranslationGroups(collection);
  return [...groups.values()]
    .map((g) => g[locale])
    .sort((a, b) => (a.data as { order: number }).order - (b.data as { order: number }).order);
}

/**
 * Los alternates de una entrada: la URL equivalente en cada idioma.
 *
 * Esto es lo que hace que el conmutador lleve a la misma página en el
 * otro idioma y no a la portada, que es el fallo de la receta oficial.
 */
export async function entryAlternates<C extends LocalizedCollection>(
  collection: C,
  translationKey: string,
  toPath: (locale: Locale, entry: CollectionEntry<C>) => string,
): Promise<Record<Locale, string>> {
  const groups = await loadTranslationGroups(collection);
  const group = groups.get(translationKey);
  if (!group) {
    throw new Error(`[i18n] ${collection}: no existe el translationKey "${translationKey}".`);
  }
  return Object.fromEntries(LOCALES.map((l) => [l, toPath(l, group[l])])) as Record<Locale, string>;
}
