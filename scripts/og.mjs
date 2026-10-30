#!/usr/bin/env node
/**
 * Genera las dos tarjetas sociales, 1200×630, desde los tokens y las
 * fuentes reales del sitio.
 *
 * Vive aquí y no como asset suelto porque la tarjeta es lo primero que ve
 * cualquiera que reciba un enlace, y es el artefacto que más fácil se
 * queda atrás: cuando este sitio reemplazó su mundo visual, las dos PNG
 * siguieron mostrando la hoja de puntuación anterior —con «PUESTO
 * EVALUADO» y «DECLARADO POR EL PROPIO AUTOR» impresos— durante todo el
 * rediseño. Un script las vuelve a hacer en diez segundos; un PNG a mano
 * no se rehace nunca.
 *
 *   node scripts/og.mjs
 *
 * Salida: public/og/og-es.png y public/og/og-en.png. Van en public/ y no
 * en src/assets/ porque una URL de Open Graph tiene que ser estable: los
 * rastreadores la cachean y un nombre con hash la rompería en cada build.
 */

import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const CHROME =
  process.env.CHROME_PATH ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const OUT = resolve('public/og');

const COPY = {
  es: {
    role: 'Desarrollador fullstack',
    place: 'Ciudad de Panamá',
    lede: 'Tres sistemas con el código abierto',
    rows: [
      ['chenchén', 'finanzas personales que concilian con el banco'],
      ['loklflow', 'un sistema para llevar un restaurante'],
      ['mundial-2026-ml', 'un predictor del Mundial 2026'],
    ],
  },
  en: {
    role: 'Fullstack developer',
    place: 'Panama City',
    lede: 'Three systems with the source open',
    rows: [
      ['chenchén', 'personal finance that reconciles with the bank'],
      ['loklflow', 'a system for running a restaurant'],
      ['mundial-2026-ml', 'a World Cup 2026 predictor'],
    ],
  },
};

const page = (c) => `<!doctype html>
<html><head><meta charset="utf-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&family=Archivo+Narrow:wght@700&family=Chivo+Mono:wght@400;600&display=block" rel="stylesheet">
<style>
  :root{
    --stock:oklch(0.957 0.008 175);
    --stock-raised:oklch(0.982 0.005 175);
    --ink-form:oklch(0.505 0.085 218);
    --ink-rule-strong:oklch(0.735 0.05 218);
    --graphite:oklch(0.245 0.012 205);
    --graphite-soft:oklch(0.452 0.018 205);
    --mass:oklch(0.245 0.012 205);
    --mass-ink:oklch(0.975 0.005 180);
    --mass-ink-soft:oklch(0.975 0.005 180 / .72);
    --mass-rule:oklch(0.975 0.005 180 / .26);
    --mass-hatch:oklch(0.975 0.005 180 / .075);
  }
  *{box-sizing:border-box;margin:0;padding:0}
  html,body{width:1200px;height:630px;overflow:hidden}
  body{background:var(--stock);font-family:'Archivo',sans-serif;-webkit-font-smoothing:antialiased;
       display:flex;flex-direction:column}
  /* POCHÉ: el material cortado, relleno sólido, con su trama a 45°. */
  .poche{position:relative;isolation:isolate;overflow:hidden;background:var(--mass);
         color:var(--mass-ink);flex:0 0 372px;padding:52px 64px 0;display:flex;flex-direction:column;justify-content:center}
  /* CAMPO DE ESFUERZO: donde la carga aterriza, el material trabaja. */
  .poche::before{content:'';position:absolute;inset:0;z-index:-1;
    background:radial-gradient(58% 130% at 22% -10%,
      oklch(0.505 0.185 27 / .92) 0%, oklch(0.48 0.15 45 / .6) 26%,
      oklch(0.452 0.13 295 / .36) 48%, oklch(0.505 0.085 218 / .28) 68%, transparent 88%);}
  .poche::after{content:'';position:absolute;inset:0;z-index:-1;
    background:repeating-linear-gradient(-45deg,var(--mass-hatch) 0 1px,transparent 1px 9px);}
  .name{font-weight:700;font-size:118px;line-height:.86;letter-spacing:-.045em}
  .meta{display:flex;gap:40px;margin-top:30px;padding-top:20px;border-top:1px solid var(--mass-rule)}
  .plate{font-family:'Archivo Narrow',sans-serif;font-weight:700;font-size:17px;
         letter-spacing:.14em;text-transform:uppercase;color:var(--mass-ink-soft)}
  .sheet{flex:1;padding:26px 64px 0;display:flex;flex-direction:column}
  .lede{font-family:'Archivo Narrow',sans-serif;font-weight:700;font-size:17px;letter-spacing:.14em;
        text-transform:uppercase;color:var(--ink-form)}
  .rows{margin-top:14px;display:grid;gap:0}
  .row{display:flex;align-items:baseline;gap:18px;padding:11px 0;border-top:1px solid var(--ink-rule-strong)}
  .row:first-child{border-top-width:0}
  .id{font-family:'Chivo Mono',monospace;font-weight:600;font-size:23px;color:var(--graphite);
      letter-spacing:-.02em;flex:0 0 268px}
  .say{font-size:23px;color:var(--graphite-soft);letter-spacing:-.01em}
</style></head>
<body>
  <div class="poche">
    <div class="name">Juan<br>Castillo</div>
    <div class="meta"><span class="plate">${c.role}</span><span class="plate">${c.place}</span></div>
  </div>
  <div class="sheet">
    <div class="lede">${c.lede}</div>
    <div class="rows">
      ${c.rows.map(([id, say]) => `<div class="row"><span class="id">${id}</span><span class="say">${say}</span></div>`).join('')}
    </div>
  </div>
</body></html>`;

if (!existsSync(CHROME)) {
  console.error(`No encuentro Chrome en ${CHROME}. Define CHROME_PATH.`);
  process.exit(1);
}

mkdirSync(OUT, { recursive: true });
const tmp = mkdtempSync(join(tmpdir(), 'og-'));

for (const [lang, c] of Object.entries(COPY)) {
  const html = join(tmp, `${lang}.html`);
  writeFileSync(html, page(c), 'utf8');
  const out = join(OUT, `og-${lang}.png`);
  execFileSync(
    CHROME,
    [
      '--headless',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-color-profile=srgb',
      '--window-size=1200,630',
      // Las fuentes vienen de la red: sin presupuesto de tiempo virtual la
      // captura sale con la fuente de reserva.
      '--virtual-time-budget=8000',
      `--screenshot=${out}`,
      `file://${html}`,
    ],
    { stdio: 'ignore' },
  );
  const { size } = statSync(out);
  console.log(`· og-${lang}.png  ${(size / 1024).toFixed(0)} KB`);
}

console.log('✓ tarjetas sociales regeneradas');
