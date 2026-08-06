import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

import { LOCALES } from './i18n/config';

/** Base común a toda colección traducida.
 *
 *  `translationKey` es lo que une el par ES/EN. `lang` es redundante con
 *  el directorio del archivo a propósito: src/i18n/content.ts compara los
 *  dos y lanza si no coinciden, que atrapa el error clásico de copiar
 *  es/x.mdx a en/x.mdx y olvidar cambiar el frontmatter. */
const localized = z.object({
  lang: z.enum(LOCALES),
  translationKey: z.string().min(1),
});

/** Una cifra con su etiqueta. `value` es texto, no número, porque muchas
 *  son compuestas ("7.269 → 1.375") o ya vienen formateadas por locale;
 *  formatNumber() se usa en el componente cuando el dato es numérico. */
const metric = z.object({
  value: z.string().min(1),
  label: z.string().min(1),
  note: z.string().optional(),
});

const caseStudies = defineCollection({
  loader: glob({ base: './src/content/case-studies', pattern: '**/*.mdx' }),
  schema: ({ image }) =>
    localized.extend({
      /** El nombre del sistema, tal como se llama el repositorio. Es un
       *  identificador, así que se compone en mono y no se traduce. */
      name: z.string().min(1),

      /** Qué ES el sistema, en una frase llana, sin argumento y sin
       *  metáfora: «un sistema para llevar un restaurante entero».
       *
       *  Existe porque `title` es una afirmación —«Un banco sin columna
       *  de saldo»— que funciona como titular de un caso y no dice
       *  absolutamente nada sobre qué hace el software. En la portada,
       *  donde el lector todavía no sabe qué está mirando, va esto. */
      summary: z.string().min(1),

      title: z.string().min(1),

      /** Una afirmación que podría ser falsa, no una categoría.
       *  12–18 palabras. */
      thesis: z.string().min(1),

      role: z.string().min(1),
      timeframe: z.string().min(1),

      /** Frase honesta de estado, en las palabras del sitio: "demo en
       *  vivo", "desplegado, acceso restringido". No un enum de colores. */
      status: z.string().min(1),

      /** El sello de revisión.
       *
       *  `live` es lo que puedes comprobar ahora mismo, y lleva la tinta
       *  violeta que lo promete. `restricted` es lo que está desplegado
       *  pero no puedes abrir: va en gris a propósito, porque un enlace
       *  que rebota en un login no merece el color que dice «compruébalo».
       *  La diferencia entre los dos tiene que verse sin leer. */
      stamp: z.enum(['live', 'restricted']).optional(),

      repoUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),

      /** La franja de hechos: seis renglones, una línea tipográfica.
       *  Se eligen para que al menos dos sean argumentos, no conteos. */
      facts: z.array(z.string().min(1)).min(3).max(8),

      /** La cifra que va en la columna de puntuación del índice. */
      keyFigure: metric,

      /** Lo declarado como no construido, en corto, para el bloque de
       *  deducciones del índice. La página de detalle lo desarrolla. */
      limits: z.array(z.string().min(1)).min(1).max(4),

      /** Agrupado por capa; ninguna tecnología aparece sin su capa. */
      stack: z
        .array(
          z.object({
            layer: z.string().min(1),
            items: z.array(z.string().min(1)).min(1),
          }),
        )
        .min(1),

      /** Conteos exhaustivos, para la ficha técnica al pie. */
      sheet: z.array(metric).min(1),

      cover: image().optional(),
      coverAlt: z.string().optional(),

      order: z.number().int().positive(),
    })
    // Una imagen sin texto alternativo es un fallo de accesibilidad que
    // el build puede atrapar, así que lo atrapa.
    .refine((d) => !d.cover || (d.coverAlt && d.coverAlt.length > 0), {
      message: 'cover requiere coverAlt',
      path: ['coverAlt'],
    }),
});

/** Proyectos de mención breve. Nunca casos de estudio. */
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.mdx' }),
  schema: localized.extend({
    name: z.string().min(1),
    claim: z.string().min(1),
    stack: z.array(z.string().min(1)).min(1),
    repoUrl: z.string().url().optional(),
    order: z.number().int().positive(),
  }),
});

export const collections = { caseStudies, projects };
