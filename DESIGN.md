---
name: Juan Castillo — Portfolio
description: Una hoja de puntuación de competencia: lo no logrado se anota en la misma tinta que lo logrado.
colors:
  stock: "oklch(0.957 0.008 175)"
  stock-sunk: "oklch(0.928 0.01 175)"
  stock-raised: "oklch(0.982 0.005 175)"
  ink-form: "oklch(0.505 0.085 218)"
  ink-form-soft: "oklch(0.53 0.078 218)"
  ink-rule: "oklch(0.845 0.032 218)"
  ink-rule-strong: "oklch(0.735 0.05 218)"
  graphite: "oklch(0.245 0.012 205)"
  graphite-soft: "oklch(0.452 0.018 205)"
  judge: "oklch(0.505 0.185 27)"
  judge-soft: "oklch(0.62 0.15 27)"
  stamp: "oklch(0.452 0.13 295)"
typography:
  label:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.11em"
  micro:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.35
  caption:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  lead-lg:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.55
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.02em"
  title-lg:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.02em"
  identity:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline-sm:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline-lg:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  score:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.03em"
    fontFeature: "tnum 1"
  code:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0"
spacing:
  row: "1rem"
  block: "3rem"
  label-gutter: "4.75rem"
  label-gutter-wide: "7.5rem"
  score-column: "13rem"
components:
  field-label:
    textColor: "{colors.ink-form}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
  field-value:
    textColor: "{colors.graphite}"
    typography: "{typography.body}"
  score-figure:
    textColor: "{colors.graphite}"
    typography: "{typography.score}"
  judge-mark:
    textColor: "{colors.judge}"
    typography: "{typography.body}"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.25rem 0.5rem"
  link-inline:
    textColor: "{colors.graphite}"
    typography: "{typography.body}"
  link-inline-hover:
    textColor: "{colors.graphite}"
    typography: "{typography.body}"
---

# Design System: Juan Castillo — Portfolio

## Overview

**North star: la hoja de puntuación.** Una copia al carbón de una hoja de evaluación de competencia, impresa en una sola tinta. La regla que gobierna todo el sistema es una separación de tintas con significado:

- lo **impreso de fábrica** —el rubro, los nombres de campo, las reglas de la retícula— va en cian de formulario;
- lo que **de verdad pasó** —los valores rellenados, la prosa, las cifras— va en grafito;
- lo que **no puntuó** va en rojo de juez;
- lo **comprobable ahora mismo** lleva el recuadro violeta de estado.

Ningún elemento mezcla esos papeles. Si un dato es contenido, va en grafito; si es la etiqueta que lo nombra, va en cian. Esa disciplina es el sistema entero, y es también el argumento del sitio: un formulario anota lo no logrado con la misma mano que lo logrado.

Claro es el modo primario porque un formulario se lee bajo luz de oficina o de pabellón. Oscuro es la sesión de noche: el mismo papel bajo poca luz manda el fondo a pizarra y deja la tinta cian encendida. Los dos son deliberados; ninguno es un tema por defecto.

**Anti-referencias confirmadas:** la retícula oscura de tarjetas de proyecto con acento eléctrico, y su opuesto editorial en crema con serif de alto contraste. Las dos quedaron descartadas explícitamente al elegir el mundo.

## Colors

Estrategia: **paleta completa con papeles nombrados**, no neutros con un acento. El cian de formulario ocupa una porción grande de la superficie —cada regla, cada etiqueta, cada línea de retícula— así que no es un acento, es la tinta del documento.

| Papel | Token | Uso |
|---|---|---|
| Papel | `stock` | Fondo de página. Frío con dejo verde, copia al carbón. Nunca crema. |
| Papel hundido | `stock-sunk` | Bloques de código, citas de evidencia, código inline. |
| Papel realzado | `stock-raised` | Interior de las figuras y los diagramas. |
| Tinta impresa | `ink-form` | Etiquetas de campo, encabezados de tabla, enlaces en prosa. |
| Tinta impresa suave | `ink-form-soft` | Números de renglón, periodos y fechas, subrayado en reposo de enlaces primarios. |
| Regla | `ink-rule` | Separador de 1px entre renglones. |
| Regla fuerte | `ink-rule-strong` | Cabecera de tabla (1,5px), marco de figura, doble regla de total. |
| Grafito | `graphite` | Todo el texto de contenido. |
| Grafito suave | `graphite-soft` | Texto secundario. Tintado desde el matiz del papel, nunca gris neutro. |
| Rojo de juez | `judge` | Deducciones, lo declarado sin lograr, la regla que abre ese bloque. |
| Sello | `stamp` | Sólo el estado comprobable en vivo. Máximo dos por página. |

**Contraste medido sobre `stock`** (todos pasan su piso): `graphite` 13,5:1 · `graphite-soft` 6,5:1 · `ink-form` 5,1:1 · `ink-form-soft` 4,5:1 · `judge` 5,7:1 · `stamp` 6,9:1.

`ink-rule-strong` está en 2,05:1 y **sólo puede usarse para reglas estructurales y marcos**, nunca como texto ni como el único indicador de un control. Ese error se cometió una vez —era el subrayado en reposo de los tres enlaces primarios— y se corrigió a `ink-form-soft`.

## Typography

Dos familias, una sola voz. **Archivo** para todo el contenido y **Archivo Narrow** para las etiquetas de campo: la misma tipografía en dos anchos, que es exactamente cómo funciona un formulario impreso de verdad. **Chivo Mono** queda reservada a código, rutas de archivo e identificadores — nunca como disfraz de «técnico».

La rampa no tiene cara de display. **El tipo más grande de cualquier página es una cifra tabular**, porque la tinta más grande de un formulario son sus números; la contención es el compromiso, no una carencia.

### La escala, y por qué tiene trece pasos

Son trece porque casi todo papel aparece como **par responsivo**: el móvil usa un paso y el escritorio el siguiente. No es deriva; es que un valor grande al lado de una canaleta de `4.75rem` en 390px sólo cabe si baja un paso, y la canaleta no se negocia.

| Paso | rem | px | Papel |
|---|---|---|---|
| `label` | 0.6875 | 11 | Etiqueta de campo, encabezado de tabla, epígrafe de figura |
| `micro` | 0.75 | 12 | Identificador en mono, etiqueta de cifra, notas de renglón |
| `caption` | 0.8125 | 13 | Epígrafes, franja de hechos, fechas, código |
| `body-sm` | 0.9375 | 15 | Cuerpo de interfaz, valores de lista, prosa de decisión |
| `body` | 1.0625 | 17 | Valor de campo, tesis de renglón |
| `lead` | 1.1875 | 19 | Título de renglón en móvil, tesis de caso en escritorio |
| `lead-lg` | 1.25 | 20 | La tesis de la portada en escritorio |
| `title` | 1.3125 | 21 | Título de renglón en escritorio |
| `title-lg` | 1.375 | 22 | Encabezado de decisión en escritorio |
| `identity` | 1.5 | 24 | El nombre en móvil |
| `headline-sm` | 1.75 | 28 | Título de página en móvil, encabezado de sección |
| `headline` | 2.25 | 36 | Título de página en escritorio |
| `headline-lg` | 2.5 | 40 | El nombre en escritorio, título de caso en pantalla ancha |
| `score` | 3 | 48 | La cifra de un renglón. `tabular-nums` obligatorio |

Reglas que no dependen del paso:

- `score` lleva `tabular-nums` siempre. Si las cifras no se alinean en columna, la hoja está mal impresa.
- `label` son versalitas cian con tracking de 0,11em, y **siempre son la mitad etiqueta de un par etiqueta/valor**, con su valor al lado o en la celda contigua. Jamás un rótulo decorativo encima de un titular.
- `body` y `body-sm` llevan medida de 68ch, estrechada a 62ch dentro de una celda de decisión.
- `code` es Chivo Mono, y sólo para código, rutas e identificadores.

Antes de esta versión el build usaba diecisiete pasos, con `0.875rem` haciendo el mismo trabajo que `0.8125rem`, `1rem` el mismo que `1.0625rem`, y dos columnas de puntuación con cifras de distinto tamaño. Se colapsaron; los trece que quedan son los que la escala necesita de verdad.

### Excepción declarada: el tipo dentro de un diagrama

Los diagramas SVG usan tamaños en `px` **dentro de su `viewBox`** — 9,5 a 11,5 — y esos números **no pertenecen a la escala de la página**. Un `viewBox` de 760 unidades renderizado a 1216px escala por 1,6, así que una etiqueta de 9,5 unidades sale a unos 15px en pantalla, y crece o encoge con la figura. Ligarlos a la rampa en `rem` los rompería: quedarían fijos mientras el dibujo escala.

La regla para un diagrama nuevo es proporcional, no absoluta: la etiqueta de campo a ~9,5 unidades, el texto corriente a ~10,5, y el mono de identificadores a ~11. Un detector de sistema de diseño va a marcar estos valores; son intencionales y esta sección es su justificación.

## Layout

Contenedor de `76rem` centrado, con `1rem` de padding lateral que sube a `1.5rem` desde `sm`.

**La estructura la cargan las reglas, no las cajas.** No hay una sola tarjeta en todo el sitio. Un bloque se abre con una regla fuerte de 1,5px, separa sus renglones con reglas de 1px, y cierra —cuando totaliza— con una doble regla.

**La canaleta de etiquetas se mantiene en todos los anchos**: `4.75rem` en móvil, `7.5rem` desde `sm`. Nunca colapsa a una columna, porque apilar la etiqueta sobre su valor produce exactamente el rótulo decorativo que el sistema prohíbe. Cuando el valor es grande, el valor baja de tamaño; la canaleta no desaparece.

La columna de puntuación es de `13rem` y su cifra va alineada a la derecha **en todos los anchos**. Si en móvil se va a la izquierda deja de formar columna, y sin columna tres cifras de unidades distintas se leen como tres métricas sueltas.

Medida de texto en 68ch, aplicada a los **elementos de texto** y no al contenedor, para que las figuras, los diagramas y las tablas usen todo el ancho disponible. Los epígrafes llevan 76ch.

Más espacio arriba de un encabezado que debajo. Los bloques de código y las tablas hacen scroll dentro de su contenedor; el body nunca scrollea en horizontal.

## Elevation & Depth

**El sistema es plano por convicción, no por omisión.** No hay una sola sombra. Un formulario impreso no tiene elevación: la jerarquía se produce con peso de regla (1px / 1,5px / doble) y con capas tonales de papel (`stock-sunk`, `stock`, `stock-raised`).

Prohibido introducir sombras, biseles, relieves o cualquier imitación de material físico. Una caja plana inclinada para insinuar una impresión de tinta es material imitado, y es el error que este sistema ya cometió y corrigió: el estado de sello iba rotado −1,6° y ahora es un recuadro recto.

## Shapes

`rounded.none` — **cero radio en todo el sistema.** Un formulario no tiene esquinas redondeadas.

Vocabulario de formas, completo:

- **Regla** de 1px (`ink-rule`) entre renglones.
- **Regla fuerte** de 1,5px (`ink-rule-strong`) para abrir un bloque o encabezar una tabla.
- **Doble regla** de 3px `double` sobre un total, la convención contable de «esto cierra». Una vez por página. Se implementa con `border-style: double`, nunca con `box-shadow`: una sombra se dibuja fuera de la caja de borde y produce una astilla suelta en el borde opuesto.
- **Casilla** de `0.5rem` con borde de 1px: la viñeta del sistema. En `ink-form-soft` para un punto normal, en `judge` para uno sin lograr. No hay iconos ni glifos decorativos en ninguna parte.
- **Recuadro de estado** de 1,5px en `stamp`, recto.
- **Marco de figura** de 1px `ink-rule-strong` con `0.375rem` de aire interior, para que una captura se lea como una hoja anexada.

## Components

**`field-label` + `field-value`** — el par fundamental. La etiqueta en versalitas cian nombra el campo; el valor en grafito va al lado. Nunca apilados.

**Renglón puntuado** — número de renglón en `ink-form-soft`, título con subrayado permanente en `ink-form-soft` que engrosa a `ink-form` de 2px al hover, tesis en `graphite-soft`, identificador en mono, y la cifra alineada a la derecha. El subrayado en reposo no es negociable: sin él, el destino primario se lee como un titular corriente.

**Bloque de decisión** — cinco filas etiqueta/valor en el mismo orden siempre: situación, lo que rompía, la decisión, lo que descarté, la consecuencia. La cuarta fila es la que un lector técnico más pesa.

**Bloque de honestidad** — se abre con una regla de 1,5px en `judge`, título en rojo con su casilla sin marcar, y **la misma estructura que un bloque logrado**. Esto es el sistema haciendo su argumento; no puede suavizarse ni relegarse.

**Evidencia** — cita verbatim entre reglas arriba y abajo sobre papel hundido, con atribución a `archivo:línea` en mono. Nunca un borde-izquierdo de color: un formulario encaja un campo entre reglas.

**Tabla** — encabezados en versalitas cian sobre regla fuerte, filas separadas por reglas de 1px, cero bordes verticales, columnas numéricas alineadas a la derecha con `tabular-nums`.

**Diagrama** — SVG inline, coloreado con las mismas variables del sistema para que funcione en los dos modos. Cada diagrama carga al menos una etiqueta que es un número o identificador literal del repositorio, y su epígrafe dice qué **prueba**, no qué muestra.

**Movimiento** — un solo momento orquestado: dos bloques que se asientan al cargar, el de identificación y después la descripción de la tarea. El contenido parte visible, así que sin JavaScript o con `prefers-reduced-motion` la página se ve igual de completa. No hay efectos de hover dispersos.

## Do's and Don'ts

**Do**

- Mantén la separación de tintas: cian para lo impreso, grafito para lo ocurrido, rojo para lo no logrado.
- Estructura con reglas y capas tonales de papel.
- Deja la etiqueta y su valor en la misma línea base, en todos los anchos.
- Alinea toda columna de cifras a la derecha, con `tabular-nums`, y ciérrala con un total.
- Anota lo no logrado con la misma estructura que lo logrado.
- Ancla cada diagrama en un valor literal del repositorio.

**Don't**

- No añadas sombras, biseles ni ninguna imitación de material físico.
- No pongas una etiqueta en versalitas encima de un titular: eso es un rótulo decorativo, y está prohibido en todos los anchos.
- No uses radio de esquina.
- No uses `ink-rule-strong` como texto ni como único indicador de un control (2,05:1).
- No uses mono para dar aire «técnico»; es para código, rutas e identificadores.
- No metas tarjetas. Si algo pide una tarjeta, pide un renglón reglado.
- No dejes una columna de cifras sin totalizar.
- No sustituyas un icono por un glifo Unicode ni por un emoji.
