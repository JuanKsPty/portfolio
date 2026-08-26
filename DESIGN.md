---
name: Juan Castillo — Portfolio
description: Un juego de planos estructurales. La masa del material sostiene la página, y lo que no cumple se encierra en rojo sobre el mismo plano.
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
  mass: "oklch(0.245 0.012 205)"
  mass-ink: "oklch(0.975 0.005 180)"
  mass-ink-soft: "oklch(0.975 0.005 180 / 0.72)"
  mass-rule: "oklch(0.975 0.005 180 / 0.26)"
  mass-hatch: "oklch(0.975 0.005 180 / 0.075)"
  focus: "oklch(0.505 0.085 218)"
typography:
  plate:
    fontFamily: "Archivo Narrow, Arial Narrow, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.14em"
  micro:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
  note:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.65
  sm:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.6
  base:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  lead:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.1875rem, 1.05rem + 0.6vw, 1.375rem)"
    fontWeight: 400
    lineHeight: 1.45
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.25rem, 1.1rem + 0.75vw, 1.75rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.03em"
  h2:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1.2rem + 1.5vw, 2.25rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.032em"
  h1:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 1.35rem + 2.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  name:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 1.1rem + 8.6vw, 7.5rem)"
    fontWeight: 700
    lineHeight: 0.86
    letterSpacing: "-0.045em"
  code:
    fontFamily: "Chivo Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  none: "0"
spacing:
  sheet: "84rem"
  gutter: "1rem"
  gutter-wide: "1.5rem"
  section: "clamp(3rem, 7vw, 4.5rem)"
  meta-col: "16rem"
  hair: "1px"
  med: "1.5px"
  cut: "2.5px"
components:
  plate:
    textColor: "{colors.ink-form}"
    typography: "{typography.plate}"
    rounded: "{rounded.none}"
  plate-mass:
    textColor: "{colors.mass-ink-soft}"
    typography: "{typography.plate}"
  plate-judge:
    textColor: "{colors.judge}"
    typography: "{typography.plate}"
  poche:
    backgroundColor: "{colors.mass}"
    textColor: "{colors.mass-ink}"
    rounded: "{rounded.none}"
  num:
    textColor: "{colors.graphite}"
    typography: "{typography.sm}"
  ident:
    textColor: "{colors.graphite-soft}"
    typography: "{typography.code}"
  projname:
    textColor: "{colors.graphite}"
    typography: "{typography.code}"
  stackline-layer:
    textColor: "{colors.ink-form}"
    typography: "{typography.code}"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.plate}"
    rounded: "{rounded.none}"
    padding: "0.22rem 0.5rem"
  stamp-muted:
    textColor: "{colors.graphite-soft}"
    typography: "{typography.plate}"
    rounded: "{rounded.none}"
    padding: "0.22rem 0.5rem"
  btn:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.stock}"
    typography: "{typography.note}"
    rounded: "{rounded.none}"
    padding: "0.72rem 1.15rem"
  btn-hover:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
  btn-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.graphite}"
    typography: "{typography.note}"
    rounded: "{rounded.none}"
    padding: "0.72rem 1.15rem"
  btn-onmass:
    backgroundColor: "{colors.mass-ink}"
    textColor: "{colors.mass}"
    typography: "{typography.note}"
    rounded: "{rounded.none}"
    padding: "0.72rem 1.15rem"
  link:
    textColor: "{colors.graphite}"
    typography: "{typography.base}"
  detail-frame:
    backgroundColor: "{colors.stock-raised}"
    rounded: "{rounded.none}"
    padding: "0.45rem"
  titleblock-cell:
    backgroundColor: "{colors.stock-raised}"
    textColor: "{colors.graphite}"
    rounded: "{rounded.none}"
    padding: "0.6rem 0.8rem"
---

# Design System: Juan Castillo — Portfolio

## Overview

**Creative North Star: «El juego de planos estructurales»**

El argumento del sitio es que la regla que importa la aguanta el sustrato y no un comentario. Un plano estructural es exactamente ese argumento dibujado: el recorrido de la carga no es opinable, y donde el detalle no cumple, el revisor lo encierra en rojo sobre el mismo plano en el que dibujó lo que sí cumple. No es una metáfora aplicada por encima; es la forma que ya tenía el contenido.

Tres movimientos firman el mundo, y ninguno es decorativo. El **poché** —el material que el corte atraviesa, relleno sólido— es masa real en la página: bandas a sangre que ocupan regiones enteras y son la razón por la que el sitio no vuelve a leerse como una hoja en blanco. El **campo de esfuerzo** es el degradado saturado que marca dónde aterriza la carga, y es el único lugar del sistema donde el color se satura de verdad. La **llamada de deficiencia** es el anillo rojo sobre el detalle que no cumple, y es cómo se declara una brecha sin inventar un vocabulario que el lector tenga que aprender primero.

Claro es el modo primario: un plano se lee sobre la mesa, bajo luz de oficina. Oscuro es la sesión de noche y no es un tema por defecto — en oscuro el poché se hunde **por debajo** del papel en vez de subir, porque el material cortado nunca puede leerse más ligero que la hoja que lo rodea.

**La Ley de la Copia — la regla más importante del sistema.** **LA METÁFORA VIVE EN EL DIBUJO, NUNCA EN LAS PALABRAS.** Ninguna etiqueta de este sitio puede exigir que conozcas el mundo visual para entenderla. El build anterior rotuló la lista de casos «Renglones evaluados» y las brechas «Declarado por el propio autor», y el usuario no pudo leerlo. El cuadro de rótulo sobrevive como **forma** —es un titleblock de plano— pero sus **campos son planos**: Trabajo, Desde, Lenguajes, Código público, Dónde estoy, Actualizado. Si un rótulo nuevo sólo tiene sentido sabiendo que esto es un plano, el rótulo está mal escrito, no el lector.

**Anti-referencias confirmadas, las tres explícitas:**

- la retícula oscura de tarjetas de proyecto con acento eléctrico;
- su opuesto editorial en crema con serif de alto contraste;
- **la hoja de puntuación que este sitio fue antes.** Puso la metáfora en las etiquetas en vez de en el dibujo, resolvió cada cifra como un KPI suelto, y era ilegible. Es una anti-referencia de pleno derecho, no una versión anterior a la que se pueda volver por partes.

**Key Characteristics:**

- Una sola banda de material en todo el sitio: el primer viewport de la portada, con el nombre calado. Era una por página y había dos en la portada; ahora es una y no vuelve.
- Un solo punto saturado en todo el sitio, y es el campo de esfuerzo dentro de esa banda.
- El nombre del repositorio es el título de un proyecto, en la tipografía del código, y es el tipo mayor de su bloque.
- Las cifras viven en un solo sitio por página —la ficha técnica— y nunca sueltas en el cuerpo.
- Estructura por peso de plumilla, no por cajas: cero tarjetas, cero sombras, cero radio.
- La brecha se marca en rojo sobre el mismo plano que lo que sí cumple, nunca en la letra chica.
- Cero JavaScript en todo el sitio; un solo momento de movimiento, y es opcional.

## Colors

**Los valores son heredados y están fijados.** La paleta es byte a byte la misma que la del build anterior porque el usuario la fijó explícitamente («la paleta está bien»). Lo que cambió por completo son los **papeles**: cada token significa hoy otra cosa. No reasignes un papel sin decirlo, y no cambies un valor: están pinchados.

El cambio de fondo es el cian. **Ya no es «lo que el formulario imprimió»: es la capa de anotación de un dibujo** — cotas, ejes, guías y el lettering de placa. Esa es la razón por la que el cian puede ocupar tanta superficie sin ser un acento: en un plano la anotación está en todas partes y aun así nunca es el dibujo.

### Primary — el sustrato y su material

| Papel | Token | Uso |
|---|---|---|
| Papel de plano | `stock` | Fondo de página. Frío, con un dejo verde. Nunca crema. |
| Papel hundido | `stock-sunk` | Bloques de código, código en línea, citas de evidencia, marco de figura fotográfica. |
| Papel realzado | `stock-raised` | Interior del marco de detalle, fondo de diagrama, celdas del cuadro de rótulo, aire de montaje de las capturas. |
| Poché | `mass` | El material que el corte atraviesa, relleno sólido. La masa de la página. |
| Tinta sobre poché | `mass-ink` | Todo texto que cae dentro del poché. |
| Tinta sobre poché, suave | `mass-ink-soft` | Placas dentro del poché (`.plate-mass`). |
| Regla sobre poché | `mass-rule` | La línea fina dentro del material. Nunca texto. |
| Trama del poché | `mass-hatch` | La trama a 45° del hormigón seccionado, sobre el sólido. Decorativa y a `z-index: -1`. |

### Secondary — la capa de anotación

| Papel | Token | Uso |
|---|---|---|
| Cian de anotación | `ink-form` | Lettering de placa, encabezados de tabla, enlaces en prosa, navegación, líneas de flujo y etiquetas de campo dentro de los dibujos. |
| Cian de anotación, suave | `ink-form-soft` | Periodos y fechas, marcas de eje de las viñetas, subrayado en reposo de los destinos primarios, notas de la ficha técnica. Lleva contenido real, así que no baja de 4,5:1 sobre el papel. |
| Regla fina | `ink-rule` | Separador de 1px entre filas, borde de código y de etiqueta. |
| Regla de contorno | `ink-rule-strong` | Reglas de 1,5px, marcos de figura y de detalle, separadores decorativos. **Nunca texto.** |

### Tertiary — el rojo del revisor y el sello

| Papel | Token | Uso |
|---|---|---|
| Rojo de revisión | `judge` | La llamada de deficiencia y sólo eso: el anillo, la línea de revisión que la abre, el corte por fecha del dibujo de `mundial-2026-ml`. Racionado. |
| Sello | `stamp` | Sólo el estado comprobable ahora mismo (`Verificable en vivo`). Máximo dos por página. |

`judge-soft` está declarado en los tres bloques de tema y **hoy no tiene ni un consumidor en el build**. No es parte del sistema hasta que algo lo use; si lo usas, documenta su papel aquí primero.

### El campo de esfuerzo

`.stress::before` es un `radial-gradient` con cuatro paradas literales —rojo de revisión a 0,92, naranja a 0,60, violeta a 0,36 y cian a 0,28— que **no** son tokens y son idénticas en los dos temas. Se compone siempre sobre el poché, nunca sobre el papel.

### Contraste medido

Medido desde los valores OKLCH del token, compuesto en sRGB, WCAG 2.1. **Todos los pares que el build usa de verdad pasan su piso.**

**Sobre `stock` (claro / oscuro):** `graphite` 14,38 / 14,76 · `graphite-soft` 6,48 / 7,62 · `ink-form` 5,06 / 7,86 · `ink-form-soft` 4,53 / 5,04 · `judge` 5,73 / 5,58 · `stamp` 6,93 / 6,77 · `ink-rule-strong` 2,06 / 2,43 · `ink-rule` 1,41 / 1,57.

**Sobre `mass` (claro / oscuro):** `mass-ink` 15,10 / 17,73 · `mass-ink-soft` 8,41 / 8,73 · `mass-rule` 2,29 / 1,66 · `mass-hatch` 1,24 / 1,09.

**Sobre `stock-raised` (claro / oscuro),** que es donde viven los dibujos: `graphite` 15,39 / 13,10 · `graphite-soft` 6,93 / 6,77 · `ink-form` 5,41 / 6,98 · `judge` 6,14 / 4,95. `ink-form-soft` daría 4,47 en oscuro y por eso no aparece ahí; no lo metas.

**Sobre `stock-sunk` (claro / oscuro):** `graphite` 13,12 / 15,77 · `ink-form` 4,61 / 8,40. `ink-form-soft` daría 4,14 en claro y por eso no aparece ahí tampoco.

**Sobre el campo de esfuerzo**, muestreando la geometría real del degradado bajo cada bloque de texto del poché y de 390 a 1728px: el nombre en `mass-ink` no baja de **9,28 (claro) / 9,85 (oscuro)**, y las placas en `mass-ink-soft` no bajan de **6,87 / 7,52**. En el núcleo del degradado —la parada roja al 0,92, que cae fuera del lienzo por arriba— `mass-ink` daría 6,64 / 6,37 y `mass-ink-soft` 4,09 / 3,79. De ahí la regla que sigue.

### Named Rules

**La regla de la capa de anotación.** El cian es anotación de dibujo: cotas, ejes, guías, lettering de placa, enlaces. Nunca es contenido. Si un dato es lo que el lector vino a leer, va en grafito; si es lo que lo nombra o lo mide, va en cian.

**La regla de una sola saturación.** El campo de esfuerzo aparece **una vez por página** y sólo sobre el poché. Es la única saturación real del sistema; una segunda la anula.

**La regla del núcleo.** Sobre el campo de esfuerzo, texto sólo en `mass-ink`. `mass-ink-soft` cae a 3,79:1 en el núcleo del degradado y no puede llevar texto pequeño ahí.

**La regla de la regla estructural.** `ink-rule` e `ink-rule-strong` son reglas, marcos y separadores decorativos. **Nunca texto, nunca el único indicador de un control.** `ink-rule-strong` está en 2,06:1 en claro y 2,43:1 en oscuro; ese error ya se cometió una vez —era el subrayado en reposo de los enlaces primarios— y se corrigió a `ink-form-soft`.

## Typography

**Display / cuerpo:** Archivo (con Helvetica Neue, Arial, sans-serif).
**Placa:** Archivo Narrow (con Arial Narrow, sans-serif).
**Código:** Chivo Mono (con ui-monospace, monospace).

**Carácter:** una sola voz en dos anchos. Archivo lleva absolutamente todo el contenido y todas las cifras; Archivo Narrow, sólo el lettering de placa. Las tres se auto-hospedan en tiempo de build (Astro `fonts`), así que no hay petición a un tercero en runtime, y sólo dos se precargan: las dos que pintan en el primer viewport.

**El tipo más grande del sitio es una palabra, no una cifra.** «Juan Castillo» calado en el poché, a `name`. Eso es un cambio deliberado respecto del build anterior, donde el mayor tamaño de cada página era un número: lo que la portada tiene que dejar en la memoria es quién sostiene esto.

### Hierarchy

La rampa son **nueve pasos** en `--fs-*`, de `plate` a `name`. El nombre de un repositorio no sale de la rampa: se compone en `code` con su propio `clamp()` en la página que lo pinta, porque es un identificador y no un paso de la escala de texto. Los cuatro pasos grandes son pares `clamp()`, así que el par móvil/escritorio no duplica el paso: no hay una escala de móvil y otra de escritorio, hay una escala que respira.

| Paso | Valor | Papel |
|---|---|---|
| `plate` | 0.6875rem (11px) | Lettering de placa, encabezado de tabla, sello, conmutador de idioma |
| `micro` | 0.75rem (12px) | Etiqueta de tecnología, enlace «ver más», barra de navegación |
| `note` | 0.8125rem (13px) | Franja de hechos, epígrafes, periodos, botones, filas de la ficha |
| `sm` | 0.9375rem (15px) | Cuerpo de interfaz: viñetas, brechas, valores del cuadro de rótulo, celdas de tabla |
| `base` | 1.0625rem (17px) | Cuerpo de artículo (`.prose-sheet`), resumen de caso, título de una llamada de deficiencia |
| `lead` | clamp(1.1875rem → 1.375rem) | Tesis de portada, tesis de caso, entradilla de página |
| `title` | clamp(1.25rem → 1.75rem) | Nombre de repositorio en la portada, título de caso en el índice, `h2` de artículo |
| `h2` | clamp(1.5rem → 2.25rem) | Encabezado de sección |
| `h1` | clamp(1.875rem → 3rem) | Título de página, título de caso, cierre de la portada |
| `name` | clamp(2.75rem → 7.5rem) | El nombre en el poché. Una vez en todo el sitio |

Reglas que no dependen del paso:

- Toda cifra lleva `tabular-nums`: aplicado por selector a `table`, `.tnum`, `time` y `.num`. Si las cifras no se alinean en columna, el plano está mal dibujado.
- La medida del cuerpo es 68ch, estrechada a 62ch dentro de una celda de decisión. Los epígrafes van a 76ch.
- `font-synthesis-weight: none`: si un peso no está cargado, se ve, no se falsifica.

### Named Rules

**La regla de la placa pegada.** Una placa nombra lo que tiene **al lado o inmediatamente debajo**, y siempre es la mitad etiqueta de un par etiqueta/valor. Nunca un rótulo decorativo encima de un titular: ése es el error que hundió el build anterior.

**La regla de la mono reservada.** Chivo Mono es para código, rutas, identificadores y nombres de repositorio, y para nada más. Las cifras **no** van en mono: van en Archivo con `tabular-nums`, que es la tipografía del propio plano.

### Excepción declarada: el tipo dentro de un `viewBox`

El texto de los SVG usa tamaños en unidades de usuario **dentro de su `viewBox`** —9,5 a 11,5— y esos números **no pertenecen a la rampa de la página**. Un `viewBox` de 760 unidades renderizado a 1216px escala por 1,6, así que una etiqueta de 9,5 unidades sale a unos 15px en pantalla y crece o encoge con la figura. Ligarlos a `rem` los rompería: quedarían fijos mientras el dibujo escala.

La regla para un dibujo nuevo es proporcional, no absoluta: etiqueta de placa a ~9,5 unidades, texto corriente a ~10,5, mono de identificadores a ~11. **Un detector de sistema de diseño va a marcar estos valores; son intencionales y esta sección es su justificación.**

## Layout

Ancho de lámina de `84rem` centrado, con `1rem` de padding lateral que sube a `1.5rem` desde 40rem. Una sola definición, en `.shell`: repetir el contenedor a mano en cada sección es cómo termina midiendo distinto en dos páginas.

El poché **rompe la lámina**: va a sangre, de borde a borde de la ventana, y su contenido vuelve a entrar en `.shell`. Es el único elemento del sistema que lo hace, y es lo que le da al primer viewport su escala.

Punto de quiebre principal en **52rem**, donde las filas de contenido pasan a dos columnas con una columna de metadatos de `16rem` —puesto, nivel de stack, otro proyecto— y una columna de contenido flexible. Puntos secundarios en 30rem, 40rem y 52rem. No hay más.

El ritmo vertical entre secciones es `clamp(3rem, 7vw, 4.5rem)` en las páginas interiores y `4rem / 6rem` en la portada. Más espacio arriba de un encabezado que debajo (`2.25em` contra `0.5em`).

**La medida va sobre los elementos de texto, no sobre el contenedor.** `.prose-sheet` fija `--measure: 68ch` en párrafos, listas y encabezados, y libera explícitamente figuras, tablas y contenedores con scroll. Puesta en el contenedor clampaba también las figuras, y una captura de interfaz a 620px es ilegible.

Los bloques de código y las tablas hacen scroll **dentro de su propio contenedor**; el `body` nunca scrollea en horizontal (`overflow-x: hidden` en `body`, `overflow-x: auto` en `pre` y en `.table-scroll`).

### Named Rules

**La regla del contenedor único.** Todo ancho de página sale de `.shell`. Un `max-width` a mano en una sección es una lámina que mide distinto que las demás.

## Elevation & Depth

**Cero sombras en todo el sistema, y ahora por razones de dibujo y no de formulario.** Un plano no tiene elevación: no hay luz, hay corte. La profundidad se produce con dos cosas y sólo dos:

1. **Tres pesos de plumilla** — `--w-hair: 1px`, `--w-med: 1.5px`, `--w-cut: 2.5px`. La línea de corte de 2,5px en grafito es la más pesada del plano y es la que abre una sección; por eso la cabecera no necesita ni fondo propio ni sombra para separarse del contenido.
2. **Capas tonales de papel** — `stock-sunk` < `stock` < `stock-raised`, y el poché fuera de la escala, por debajo de todas.

Prohibido introducir sombras, biseles, relieves, `backdrop-filter` o cualquier imitación de material físico.

### Named Rules

**La regla del material más denso.** `--mass` va **más oscuro que el papel en los dos modos**. En oscuro eso significa que el poché se hunde por debajo del fondo (`0.128` contra `0.205` de lightness) en vez de aclararse, que es lo que haría una «superficie elevada» de un sistema convencional. Es deliberado y es el detalle que hace que el modo oscuro no se lea como un tema por defecto: **el material cortado nunca puede leerse más ligero que la hoja que lo rodea.**

**La regla plana.** Superficies planas siempre. Si algo pide separarse, sube de peso de plumilla o cambia de capa tonal. Nunca sombra.

## Shapes

`rounded.none` — **cero radio en todo el sistema.** Un plano no tiene esquinas redondeadas. La única curva del sistema es el círculo de la llamada de deficiencia, y es un anillo de 0,7rem, no un borde redondeado.

Vocabulario de formas, completo:

- **Línea fina** (1px, `ink-rule`): separador entre filas, borde de código y de etiqueta.
- **Línea de contorno** (1,5px, `ink-rule-strong` o `judge`): abre una tabla, encabeza un bloque de brechas, dibuja el borde del cuadro de rótulo y del sello.
- **Línea de corte** (2,5px, `graphite`): abre una sección y cierra la cabecera. Es la más pesada; una por apertura.
- **Poché**: relleno sólido `mass` más trama a −45° de 1px cada 9px en `mass-hatch`, a `z-index: -1` bajo `isolation: isolate`.
- **Filas de nivel**: los cuatro niveles de uso del stack son filas regladas con la etiqueta en cian y las herramientas en mono. Sustituyen a las cuatro tramas de rayado del build anterior, que sólo significaban algo sabiendo que el sitio era un plano — la Ley de la Copia vale también para lo que se dibuja como etiqueta.
- **Marco de detalle** (`detail-frame`): 1px `ink-rule-strong` sobre `stock-raised` con 0,45rem de aire. Un dibujo anexado se lee dentro de su marco.
- **Anillo de deficiencia**: círculo de 0,7rem con borde de 1,5px en `judge`. En la llamada de sección va acompañado de una línea de revisión arriba.
- **Marca de eje**: la viñeta del sistema es un guion de 0,55rem × 1,5px en `ink-form-soft`, no un punto. No hay iconos ni glifos decorativos en ninguna parte.
- **Corte de capa**: el separador de la línea de stack es una regla de 1px de `0.85em` de alto en `ink-rule-strong`. Nunca una barra tipográfica: una `|` ahí sería texto a 2:1 de contraste.

### Named Rules

**La regla de los tres pesos.** Hay tres pesos de plumilla y no hay un cuarto. Un valor intermedio inventado (2px, 3px) rompe la lectura del plano, porque el peso de línea es la jerarquía.

**La regla del montaje.** **Las capturas conservan su proporción y el marco las abraza.** Las tres reales van de 3,2 a 1,45, y las dos alternativas se probaron y las dos fallan. Recortarlas a una proporción común se comía la mitad derecha de las dos anchas —incluido el panel del asistente que su propio texto alternativo describe—, y **una imagen que contradice a su `alt` es un fallo de accesibilidad, no una decisión de encuadre**. Montarlas dentro de un marco de proporción fija dejaba las anchas flotando en un tercio de la caja, y un recuadro casi vacío se lee como una imagen que no cargó. Que las tres filas midan distinto es el precio, y es el barato.

## Components

### Buttons

- **Forma:** recto, sin radio, borde de 1,5px.
- **Primario (`.btn`):** relleno grafito, texto en papel, `0.72rem 1.15rem`, Archivo Narrow 700 en versalitas con 0,11em de tracking.
- **Hover:** invierte a fondo transparente con texto grafito, en 140ms. Es la única transición de estado del sistema.
- **Fantasma (`.btn-ghost`):** transparente con texto y borde grafito; al hover se rellena.
- **Sobre poché (`.btn-onmass`, `.btn-onmass-ghost`):** los mismos dos, invertidos a `mass-ink`. Los controles dentro del poché invierten porque el material que los rodea es el sólido y no el papel.

### Links

- **`.link`** — el enlace de contenido lleva su subrayado **en reposo**, de 1px en `ink-form-soft`, que engrosa a 2px en `ink-form` al hover. Sin subrayado en reposo el destino primario se lee como texto corriente.
- **En prosa** — texto en `ink-form` con subrayado de 1px que engrosa a 2px.
- **Enlace primario de caso (`.links__primary`)** — texto grafito con subrayado de 2px en `ink-form`; al hover el subrayado pasa a grafito.
- **Navegación** — placas en `ink-form` con borde inferior transparente de 1,5px que aparece al hover; la página actual va en grafito con el borde puesto. `aria-current="page"` acompaña siempre al color, nunca lo sustituye.

### El bloque de proyecto (componente firma)

**El componente más importante del sistema, y el que reemplazó a la cota.** Un proyecto se cuenta siempre en el mismo orden y ese orden es la decisión: **nombre · qué es · arquitectura · stack · lo que me llevo · código**. Aparece tres veces con la misma estructura y distinta profundidad — la portada llega hasta el stack, el índice llega hasta lo que me llevo, y la página de caso añade los renglones de arquitectura, la ficha técnica y el caso completo plegado.

- **El nombre manda.** Es el nombre del repositorio, en `code`, y es el tipo mayor del bloque. Es lo que un lector técnico busca primero para ir a comprobarlo, y es el `h1` de una página de caso.
- **No hay titular.** El build anterior abría cada caso con una afirmación —«Un banco sin columna de saldo»— donde el lector todavía no sabía qué estaba mirando. Un argumento no puede ser lo primero: primero hay que decir qué es la cosa.
- **La arquitectura es una frase, y sale del README del repositorio.** En el índice, una. En la página de caso, esa frase más tres a cinco renglones. Nunca un párrafo.
- **El stack se compone como una línea de código** (`.stackline`): la capa en cian porque nombra, las tecnologías en grafito porque son el dato, separadas por una regla de 1px. Sube desde la ficha al pie porque saber con qué está hecho es lo segundo que se pregunta, no lo último.
- **Cierra con lo que me llevo**, que es prosa en primera persona y no una cifra.
- **El anti-patrón que sustituye:** la cota, que era una línea con dos topes midiendo una cifra nombrada. Resolvía bien el problema de la cifra suelta, y el problema era que la cifra no debía estar ahí: en un índice de tres proyectos, tres cifras de unidades distintas compiten y ninguna gana. Las cifras se fueron enteras a la ficha técnica.

### El caso completo, plegado

`<details>` nativo, sin una línea de JavaScript. Dentro va el argumento entero: las decisiones con su alternativa descartada, la evidencia citada, los diagramas y las brechas. Fuera queda el resumen, en unas 450 palabras contra las 3.000 de antes.

- **La marca es un más que se vuelve menos**: dos reglas cruzadas de 1,5px en cian, y la vertical desaparece al abrirse. Nunca un triángulo del navegador ni un glifo.
- **El texto está en el DOM aunque el bloque esté cerrado**, así que un buscador lo indexa y la búsqueda del navegador lo abre sola. Sin CSS se ve todo, que es la degradación correcta.
- **La cabecera se rotula en palabras planas** — «El caso completo — las decisiones, la evidencia y lo que falta». La Ley de la Copia manda aquí como en todo lo demás.

### La llamada de deficiencia

Lo que todavía no está. **Un revisor no lo relega a la letra chica: lo encierra en rojo sobre el mismo plano donde dibujó lo que sí cumple.** Tiene tres realizaciones y las tres comparten la misma marca:

- **`Honest.astro`** — llamada en tamaño de sección: regla de revisión de 1,5px en `judge` arriba, anillo de 0,7rem, título a `base`/700 en `judge`, y cuerpo con la misma estructura que un bloque logrado. Vive **dentro** del cuerpo del caso, no en una sección aparte al final.
- **Dentro del caso completo** — las brechas viven donde el lector ya tiene con qué juzgarlas. Salieron del índice de proyectos, donde catorce renglones de lo que no está construido abrían la página antes de que se supiera qué eran los proyectos. Siguen enteras y sin recortar; lo que cambió es el sitio, no el tono.
- **En el dibujo** — anillo de 1,5px más línea guía y nota, sobre el propio corte.

`.flag` en `global.css` es este mismo patrón empaquetado como primitiva suelta. **Hoy no tiene ni un consumidor**, ni en el código fuente ni en el build emitido. Existe; no es todavía parte del sistema.

**La marca es un anillo rojo más una regla de revisión arriba. Nunca un borde-izquierdo grueso de color**, que es la tarjeta de alerta de un panel de administración y no la marca de un revisor.

### El poché y el campo de esfuerzo

`.poche` es el bloque de material: fondo `mass`, texto `mass-ink`, trama a 45° y `isolation: isolate`. `.stress` se le añade encima y pinta el degradado saturado desde la esquina por donde entra la carga (`58% 130% at 22% -10%`). **Una sola aparición en todo el sitio:** el primer viewport de la portada, con `.settle`, y nada lo precede.

El cierre de la portada era un segundo bloque de material con los controles invertidos. Se fue: dos bandas oscuras en una página convierten el material en un patrón decorativo y le quitan a la primera todo lo que tenía de acontecimiento. El cierre se resuelve hoy con tipo a `h1` sobre el papel, bajo una línea de corte, igual que cualquier otra sección.

### El cuadro de rótulo

Pares etiqueta/valor en dos columnas, abiertos por una regla de 1,5px en grafito y separados por líneas finas, con una fila ancha opcional. **Sin recuadro y sin fondo propio**: era una caja con borde y celdas divididas por líneas verticales, y el sitio dejó de estar hecho de cajas para estar hecho de reglas — la misma forma que la ficha técnica de un caso. Los **campos son planos** (ver La Ley de la Copia). Aparece dos veces: como contrapeso de la tesis en la portada, y cerrando el pie en todas las páginas.

### Sellos

`.stamp` es un recuadro recto de 1,5px en violeta con placa dentro, y marca **sólo el estado comprobable ahora mismo**. `.stamp-muted` es el mismo recuadro en `graphite-soft`: un despliegue que no puedes abrir no merece el color que promete que sí. Recuadro **recto**: un sello inclinado sería material imitado, y es un error que este sistema ya cometió y corrigió.

### Tablas

Encabezados en placa cian sobre regla de contorno de 1,5px, filas separadas por líneas finas, **cero bordes verticales**, columnas numéricas alineadas al final con `tabular-nums`. Las celdas de cuerpo no llevan `nowrap`: preferimos que el texto largo envuelva antes que desbordar.

### Evidencia

Cita verbatim entre reglas arriba y abajo sobre `stock-sunk`, con atribución a `archivo:línea` en mono. **Nunca un borde-izquierdo de color.** La cita no se traduce nunca: es evidencia, no prosa.

### Diagramas

SVG en línea, coloreados con **clases dentro de un `<style>` del propio SVG** y no con atributos de presentación: `var()` es fiable en una declaración CSS y no lo es en un atributo de presentación. Fondo `stock-raised`, aspecto fijo sin `preserveAspectRatio="none"`. Cada diagrama carga al menos un valor literal del repositorio, su `alt` es obligatorio, y su epígrafe dice qué **prueba**, no qué muestra.

### Movimiento

**Un solo momento orquestado en todo el sitio,** y es el movimiento nativo de este mundo: **el material acusa la carga**. El poché se asienta (`.settle`, 560ms), el bloque siguiente lo hace 160ms después (`.settle-late`, 620ms), y el campo de esfuerzo florece a los 220ms (`stress-bloom`, 900ms). Todo en `cubic-bezier(0.16, 1, 0.3, 1)`.

- Envuelto entero en `@media (prefers-reduced-motion: no-preference)`.
- **El contenido parte visible.** Los keyframes arrancan en `opacity: 0.45` y `translateY(0.3rem)`, no en cero: sin JavaScript, con movimiento reducido, o si la animación nunca corre, la página se ve exactamente igual de completa. La animación sólo puede quitar cosas que ya están.
- **Cero JavaScript en todo el sitio.** No hay ni una etiqueta `<script>` en ninguna de las páginas emitidas. No hay efectos de hover dispersos ni una entrada idéntica repetida en cada sección.

## Do's and Don'ts

### Do:

- **Do** tratar el cian como anotación de dibujo —cotas, ejes, guías, lettering de placa— y el grafito como contenido.
- **Do** dejar la banda de material donde está —una, en el primer viewport de la portada— y resolver todo lo demás con reglas y tipo.
- **Do** limitar el campo de esfuerzo a una aparición por página, y siempre sobre el poché.
- **Do** mandar toda cifra a la ficha técnica, con su etiqueta y su nota. Una sola tabla de cifras por página.
- **Do** marcar la brecha con anillo rojo y regla de revisión, dentro del mismo bloque que lo que sí cumple.
- **Do** escribir cada etiqueta de forma que se entienda sin conocer el mundo visual (La Ley de la Copia).
- **Do** estructurar con los tres pesos de plumilla y las capas tonales de papel.
- **Do** montar las capturas dentro de un marco de proporción fija con `object-fit: contain`.
- **Do** mantener `--mass` más oscuro que `--stock` en los dos temas.
- **Do** anclar cada dibujo en un valor literal del repositorio, con `alt` obligatorio.

### Don't:

- **Don't** cambiar un valor de la paleta: están fijados por el usuario. Reasignar un papel se documenta aquí antes de hacerse.
- **Don't** escribir una etiqueta que exija conocer la metáfora del plano —«renglones evaluados», «declarado por el propio autor»— en ningún idioma.
- **Don't** sacar una cifra de la ficha técnica para ponerla grande en el cuerpo, ni abrir un caso con un titular en vez de con el nombre del repositorio.
- **Don't** marcar una brecha con un borde-izquierdo grueso de color ni mandarla a una sección al final.
- **Don't** añadir una segunda banda de material en ninguna página, ni sombras, biseles, `backdrop-filter`, radio de esquina o tarjetas. Si algo pide una tarjeta, pide una fila reglada bajo una línea de corte.
- **Don't** usar `ink-rule` ni `ink-rule-strong` como texto ni como único indicador de un control.
- **Don't** poner `ink-form-soft` sobre `stock-sunk` en claro (4,14:1) ni sobre `stock-raised` en oscuro (4,47:1).
- **Don't** poner texto en `mass-ink-soft` sobre el núcleo del campo de esfuerzo (3,79:1).
- **Don't** poner una placa en versalitas encima de un titular: eso es un rótulo decorativo, y está prohibido en todos los anchos.
- **Don't** usar mono para dar aire «técnico»; es para código, rutas e identificadores. Las cifras van en Archivo con `tabular-nums`.
- **Don't** inventar un cuarto peso de plumilla.
- **Don't** añadir JavaScript, un segundo momento de animación, ni efectos de hover dispersos.
- **Don't** sustituir un icono por un glifo Unicode ni por un emoji.
- **Don't** recortar una captura a una proporción común: se monta.
