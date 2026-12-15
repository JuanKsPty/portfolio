// Puertas sobre el build ya emitido. Corre con `npm run verify` después
// de `npm run build`. Cada comprobación existe porque su fallo es
// silencioso: un enlace roto, un PDF que nunca se compiló, un contrato de
// dirección que el build borró.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';

const DIST = 'dist';
const SEED_KEY = 'b42e0155';
const problems = [];
const notes = [];

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

if (!existsSync(DIST)) {
  console.error('dist/ no existe — corre `npm run build` primero.');
  process.exit(1);
}

const files = walk(DIST);
const pages = files.filter((f) => f.endsWith('.html'));
notes.push(`${pages.length} páginas emitidas`);

// ── 1. Los dos CV redirigen a su PDF en Google Drive ────────────────
// Los PDF ya no viven en el repo: /cv/…pdf es una redirección de
// vercel.json al archivo de Drive, así que actualizar el CV es
// reemplazar el archivo allá. Aquí solo se comprueba que la redirección
// existe; que el archivo siga compartido no se puede saber sin red.
const redirects = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects ?? [];
const redirected = new Set(redirects.map((r) => r.source));
for (const lang of ['es', 'en']) {
  const source = `/cv/juan-castillo-cv-${lang}.pdf`;
  const rule = redirects.find((r) => r.source === source);
  if (!rule) problems.push(`CV ${lang}: vercel.json no redirige ${source}`);
  else if (!/^https:\/\/drive\.google\.com\/uc\?export=download&id=[\w-]+$/.test(rule.destination)) {
    problems.push(`CV ${lang}: destino inesperado → ${rule.destination}`);
  }
}

// ── 2. El contrato de dirección sobrevivió al build ─────────────────
// Un contrato que el build borró es un contrato que nadie puede auditar.
const withContract = pages.filter((p) => readFileSync(p, 'utf8').includes(SEED_KEY));
if (withContract.length !== pages.length) {
  problems.push(
    `contrato de dirección: presente en ${withContract.length}/${pages.length} páginas`,
  );
}

// ── 3. Cada página declara canonical y los dos hreflang ────────────
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  if (!/<link rel="canonical"/.test(html)) problems.push(`${p}: sin canonical`);
  for (const l of ['es', 'en']) {
    if (!new RegExp(`hreflang="${l}"`).test(html)) problems.push(`${p}: sin hreflang ${l}`);
  }
  if (!/hreflang="x-default"/.test(html)) problems.push(`${p}: sin x-default`);
}

// ── 3b. La tarjeta social existe y es la que la página declara ─────
// `summary_large_image` sin imagen emitida no falla en ningún sitio: la
// página se ve bien y el enlace compartido sale desnudo. La única forma
// de enterarse es pegarlo en algún lado, así que se comprueba aquí.
const ogRe = /<meta property="og:image" content="([^"]+)"/;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  const m = html.match(ogRe);
  if (!m) {
    problems.push(`${p}: sin og:image`);
    continue;
  }
  const rel = new URL(m[1]).pathname;
  if (!existsSync(join(DIST, rel))) problems.push(`${p}: og:image no emitida → ${rel}`);
  // Un rastreador que no encuentra dimensiones recorta la tarjeta.
  for (const dim of ['width" content="1200', 'height" content="630']) {
    if (!html.includes(`og:image:${dim}`)) problems.push(`${p}: og:image sin ${dim.split('"')[0]}`);
  }
}

// ── 4. Los enlaces internos resuelven a un archivo emitido ─────────
const hrefRe = /href="(\/[^"#?]*)/g;
const missing = new Set();
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const [, href] of html.matchAll(hrefRe)) {
    // Un href con extensión es un activo; sin extensión es una ruta.
    const target = extname(href)
      ? join(DIST, href)
      : join(DIST, href, 'index.html');
    // Lo que vercel.json redirige no se emite a dist/, y está bien.
    if (redirected.has(href)) continue;
    if (!existsSync(target)) missing.add(`${href}  (desde ${p})`);
  }
}
for (const m of missing) problems.push(`enlace roto: ${m}`);

// ── 5. Ninguna imagen sin width/height (CLS) ni sin alt ───────────
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\bwidth=/.test(tag) || !/\bheight=/.test(tag)) {
      problems.push(`${p}: <img> sin width/height — ${tag.slice(0, 90)}`);
    }
    // Un alt VACÍO es la forma correcta de marcar una imagen decorativa,
    // y Astro lo emite como atributo escueto: `<img alt>`, que es HTML
    // válido y equivale a `alt=""`. El patrón anterior exigía el signo
    // igual, así que marcaba como error justo la marca de decorativa que
    // el sitio necesita en las capturas que van dentro de un enlace. Lo
    // que sí sigue siendo un fallo es que el atributo no esté.
    if (!/(^|\s)alt(=|\s|$)/.test(tag)) {
      problems.push(`${p}: <img> sin alt — ${tag.slice(0, 90)}`);
    }
  }
}

// ── 6. La página en inglés no puede llevar comas decimales españolas ─
// Los números viven como datos y se formatean por locale; una cifra como
// "59,96" en /en/ significa que alguien la incrustó en una cadena.
for (const p of pages.filter((f) => f.includes(`${DIST}/en/`))) {
  const text = readFileSync(p, 'utf8').replace(/<[^>]+>/g, ' ');
  // Se excluyen las citas verbatim en español, que van sin traducir a
  // propósito y sí llevan la convención española.
  const hits = [...text.matchAll(/\b\d{1,3},\d{2}\s?%/g)].map((m) => m[0]);
  if (hits.length) notes.push(`${p}: revisar cifras con coma decimal → ${hits.join(', ')}`);
}

// ── 7. El sitemap existe y lista las dos lenguas ──────────────────
const sitemap = join(DIST, 'sitemap-0.xml');
if (!existsSync(sitemap)) problems.push('falta sitemap-0.xml');
else {
  const xml = readFileSync(sitemap, 'utf8');
  if (!xml.includes('/en/')) problems.push('el sitemap no lista URLs en inglés');
}

// ── Informe ──────────────────────────────────────────────────────
for (const n of notes) console.log('·', n);
if (problems.length) {
  console.error(`\n${problems.length} problema(s):`);
  for (const p of problems) console.error('  ✗', p);
  process.exit(1);
}
console.log('\n✓ verificación en verde');
