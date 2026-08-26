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
      /** El nombre del sistema, tal como se llama el repositorio.
       *
       *  Es el TÍTULO de la página: el h1 de un caso es este nombre y no
       *  un titular. Se compone en mono porque es un identificador, y no
       *  se traduce nunca. */
      name: z.string().min(1),

      /** Un sustantivo corto que dice de qué es el repositorio, para
       *  acompañar al nombre donde el nombre solo no basta: el <title>
       *  del documento y la tarjeta social. «loklflow» no le dice nada a
       *  un buscador; «loklflow — sistema para llevar un restaurante» sí.
       *
       *  No lleva punto ni mayúscula inicial: se compone detrás del
       *  nombre. */
      tagline: z.string().min(1),

      /** Qué ES el sistema, en una frase llana y sin metáfora: «un
       *  sistema para llevar un restaurante entero». Va debajo del nombre
       *  en el índice y en la página de caso. */
      summary: z.string().min(1),

      /** El resumen de arquitectura, sacado del README del repositorio.
       *
       *  `line` es UNA frase y es la que viaja a la portada y al índice:
       *  cómo está construido, en el nivel en que se lo contarías a
       *  alguien de pie. `notes` la desarrolla en la página de caso, un
       *  renglón por cosa que haya que saber. Ninguna de las dos es un
       *  argumento — eso vive dentro del caso completo. */
      architecture: z.object({
        line: z.string().min(1),
        notes: z.array(z.string().min(1)).min(2).max(5),
      }),

      /** Lo que me llevo del proyecto: la idea que sobrevive al código.
       *  Cierra el bloque de cada proyecto, así que es lo último que lee
       *  quien no abre el caso completo. Dos o tres frases. */
      takeaway: z.string().min(1),

      role: z.string().min(1),
      timeframe: z.string().min(1),

      /** Frase honesta de estado, en las palabras del sitio: "demo en
       *  vivo", "desplegado, acceso restringido". No un enum de colores. */
      status: z.string().min(1),

      /** El sello de estado.
       *
       *  `live` es lo que puedes comprobar ahora mismo, y lleva la tinta
       *  violeta que lo promete. `restricted` es lo que está desplegado
       *  pero no puedes abrir: va en gris a propósito, porque un enlace
       *  que rebota en un login no merece el color que dice «compruébalo».
       *  La diferencia entre los dos tiene que verse sin leer. */
      stamp: z.enum(['live', 'restricted']).optional(),

      repoUrl: z.string().url().optional(),
      demoUrl: z.string().url().optional(),

      /** Lo declarado como no construido. Vive dentro del caso completo,
       *  que es donde el lector ya tiene con qué juzgarlo. */
      limits: z.array(z.string().min(1)).min(1).max(4),

      /** Agrupado por capa; ninguna tecnología aparece sin su capa. Se
       *  compone como una sola línea de identificadores, así que el orden
       *  de las capas es el orden en que se leen. */
      stack: z
        .array(
          z.object({
            layer: z.string().min(1),
            items: z.array(z.string().min(1)).min(1),
          }),
        )
        .min(1),

      /** Conteos exhaustivos, para la ficha técnica al pie. Es el único
       *  sitio del caso donde viven las cifras: quien las quiere las
       *  encuentra y quien no, no se las cruza. */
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
