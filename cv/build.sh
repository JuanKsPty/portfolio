#!/usr/bin/env bash
# Compila los dos CV a public/cv/. Paso manual local, no en CI:
# la imagen de build de Vercel no tiene TeX, y si el LaTeX alguna vez
# falla preferimos desplegar con el último PDF bueno antes que servir
# un 404 en el botón de descarga.
set -euo pipefail
cd "$(dirname "$0")"

command -v tectonic >/dev/null || {
  echo "tectonic no está instalado: brew install tectonic" >&2
  exit 1
}

# Salida reproducible: sin esto LaTeX estampa CreationDate y cada
# recompilación es un diff binario completo aunque no cambie nada.
if [ -z "${SOURCE_DATE_EPOCH:-}" ]; then
  SOURCE_DATE_EPOCH="$(git log -1 --format=%ct -- . 2>/dev/null || echo 1735689600)"
fi
export SOURCE_DATE_EPOCH
export FORCE_SOURCE_DATE=1

mkdir -p ../public/cv .build

for lang in es en; do
  tectonic -X compile --outdir=.build --keep-logs "cv.${lang}.tex"
  cp ".build/cv.${lang}.pdf" "../public/cv/juan-castillo-cv-${lang}.pdf"
  printf '→ public/cv/juan-castillo-cv-%s.pdf (%s)\n' \
    "$lang" "$(du -h "../public/cv/juan-castillo-cv-${lang}.pdf" | cut -f1 | tr -d ' ')"
done
