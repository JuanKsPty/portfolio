// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const SITE = 'https://juank.tech';

export default defineConfig({
  site: SITE,

  // localePath() en src/i18n/routes.ts emite siempre barra final.
  // Las dos cosas tienen que coincidir o el canonical y el sitemap
  // apuntarán a URLs que redirigen.
  trailingSlash: 'always',

  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: {
      // El español vive en la raíz, el inglés bajo /en/.
      prefixDefaultLocale: false,
    },
    // `fallback` queda deliberadamente sin definir: serviría la página
    // en español bajo una URL /en/ cuando falte la traducción, que es
    // exactamente la degradación silenciosa que queremos que reviente
    // el build. Las invariantes de src/i18n/content.ts lanzan en su lugar.
  },

  integrations: [
    mdx(),
    react(),
    sitemap({
      i18n: {
        defaultLocale: 'es',
        locales: { es: 'es', en: 'en' },
      },
    }),
  ],

  // Astro 7 descarga y sirve las fuentes desde nuestro propio dominio en
  // tiempo de build, así que no hay petición a un tercero en runtime.
  fonts: [
    {
      name: 'Archivo',
      cssVariable: '--ff-form',
      provider: fontProviders.google(),
      weights: ['400', '500', '600', '700'],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Helvetica Neue', 'Arial', 'sans-serif'],
    },
    {
      name: 'Archivo Narrow',
      cssVariable: '--ff-label',
      provider: fontProviders.google(),
      weights: ['500', '600', '700'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Arial Narrow', 'sans-serif'],
    },
    {
      // Reservada para código, rutas de archivo e identificadores.
      // Las cifras de puntuación NO van en mono: van en Archivo con
      // tabular-nums, que es la tipografía del propio formulario.
      name: 'Chivo Mono',
      cssVariable: '--ff-code',
      provider: fontProviders.google(),
      weights: ['400', '600'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'monospace'],
    },
  ],

  markdown: {
    // Astro 7 usa satteri() por defecto: GFM y SmartyPants son nativos
    // y los slugs de encabezado vienen incluidos. No hace falta ningún
    // plugin, así que no tocamos `processor`.
    shikiConfig: {
      themes: {
        light: 'github-light-default',
        dark: 'github-dark-default',
      },
    },
  },

  // La barra de desarrollo aparecería en cada captura de revisión.
  devToolbar: { enabled: false },

  vite: {
    plugins: [tailwindcss()],
  },
});
