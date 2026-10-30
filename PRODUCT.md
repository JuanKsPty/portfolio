# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (elección del usuario). Salida estática, MDX para los casos de estudio, islas React solo donde hay interacción real. Bilingüe ES/EN con el i18n nativo de Astro. Deploy en Vercel — elegido sobre Cloudflare Pages porque el apex de `juank.tech` está en nameservers de Hostinger con un wildcard, y migrar la zona pondría en riesgo `chenchen.juank.tech` y `loklflow.juank.tech`, que corren en un VPS aparte con Dokploy.

## Users

**Primaria: empleadores en Panamá.** Reclutadores técnicos, tech leads y dueños de empresa evaluando a un desarrollador para un puesto local o regional. Leen en español. El contexto local (UTP, EduPan, ISJUP, MEDUCA) tiene peso real para ellos, no es ruido.

**Secundaria: pares técnicos.** Desarrolladores que llegan desde GitHub o desde un enlace compartido. No quieren pitch; quieren ver si el código y el razonamiento aguantan. Van a abrir el repo y comprobar las afirmaciones.

Ambas audiencias llegan con la misma pregunta y en pocos minutos: *¿esta persona sabe construir algo que no se rompa?* La versión en inglés existe para el subconjunto de las dos que prefiere leer en inglés, con paridad total de contenido.

## Product Purpose

Un portfolio que convierte trabajo ya hecho en evidencia legible. El sitio existe para que alguien que no conoce a Juan pueda, en una sesión de lectura, formarse un juicio informado sobre cómo decide y qué construye — y luego verificarlo en el código.

Éxito: un lector técnico termina un caso de estudio con una opinión sobre el criterio de ingeniería de Juan, no solo con una lista de tecnologías que reconoce. Éxito comercial: una conversación iniciada por alguien que ya leyó y ya está convencido.

## Positioning

**Desarrollador fullstack.** Backend y la pantalla que lo usa. Sin adjetivos, sin "arquitecto", sin "apasionado por la tecnología".

Lo que un portfolio vecino no puede copiar honestamente: los casos de estudio están escritos como argumentos, con la alternativa descartada nombrada y la razón concreta por la que perdió, y con las cifras trazables a un archivo y una línea. Incluye lo que **no** está construido, dicho antes de que el lector lo descubra. Esa combinación — verificabilidad más honestidad declarada por iniciativa propia — es la posición.

## Operating Context

El lector evalúa en pocos minutos, muchas veces desde el móvil, casi siempre con otras pestañas abiertas. Va a hacer tres cosas: escanear para decidir si vale la pena leer, leer un caso si algo lo engancha, y abrir el repo para comprobar. El sitio tiene que servir a las tres.

Los tres casos de estudio son proyectos reales con código público. Dos entornos están en marcha:

- **chenchén** en `chenchen.juank.tech` corre en producción para uso propio de su autor, con datos reales, registro abierto y sin datos de ejemplo. No es una demostración y el sitio no la llama así: el enlace a la app lleva el aviso «registro abierto, sin datos de ejemplo» y nunca la palabra «demo». Ninguna captura, cifra ni dato del sitio sale de esa instancia.
- **loklflow** en `loklflow.juank.tech`, desplegado y cerrado por sesión: cualquiera con la URL llega al login y no hay credenciales de demostración publicadas.

El panel de despliegue y sus webhooks no se publican en ninguna parte. El trabajo profesional (ERP para ISJUP, plataforma ECO-LDC) es código privado de cliente: se puede caracterizar por tecnologías y escala, nunca con enlaces, fragmentos ni capturas con datos reales.

## Capabilities and Constraints

**Contenido confirmado:** hero, tres casos de estudio con página de detalle, índice de proyectos, stack agrupado por nivel de uso real, experiencia profesional, logros de robótica, CV descargable en ES y EN, contacto.

**Sin sección de notas ni blog.** Decisión explícita: ninguna sección, ninguna ruta, nada oculto a la espera de un primer post.

**Sin formulario de contacto.** Correo, LinkedIn y GitHub directos.

**Política de capturas.** Las capturas salen de instancias **locales**: chenchén con datos ficticios importados por la propia app, loklflow con la semilla de desarrollo de su repo. Nunca se capturan de producción, nunca se retocan píxeles de la UI y nunca se genera UI con IA. Todas se componen en un único formato de lámina uniforme (escritorio + móvil, o solo escritorio para las portadas; la especificación vive en DESIGN.md), en claro y oscuro. Cada proyecto lleva su pie de origen en ES y EN, visible también donde la imagen aparece en la portada: chenchén, «instancia local en `dccfdbb`; datos ficticios importados por la propia app»; loklflow, «instancia local con la semilla de desarrollo»; mundial-2026-ml, «gráfica generada por el repositorio». En ninguna captura, alt ni pie aparecen nombres de banco, credenciales, PINs ni datos de Juan; el titular ficticio no es Juan. El resto de la imaginería son artefactos de ingeniería: diagramas, cifras verificables, comentarios de código citados como evidencia.

**Interacción.** Las páginas de caso admiten islas React interactivas como mejora progresiva: el HTML del servidor entrega el estado final completo y legible sin JavaScript, y los controles aparecen al montarse la isla. Un diagrama interactivo por caso, en el resumen abierto. Inicio, Proyectos y Sobre mí no cargan JavaScript externo.

**Restricción editorial dura, no negociable:** el sitio no afirma capacidades que el código no tenga. Cada caso dice explícitamente lo que falta. chenchén: la web tiene cero pruebas y ninguna end-to-end; la migración 00011 es destructiva y no tiene vuelta atrás; el limitador de tasa vive en memoria, por proceso; solo maneja USD y tres instituciones. loklflow: su resiliencia depende del dispositivo (Service Worker + IndexedDB), pero el dinero sigue necesitando red —cobrar, abrir y cerrar turno, propinas, descuentos y venta de mostrador, entre otras, no se encolan—, el resto del panel de administración necesita el servidor, y Redis está declarado con cero código que se conecte. mundial-2026-ml tiene fuga de datos real en **cinco** de sus catorce variables, de dos tipos distintos: tres arrastran el snapshot FIFA de 2026 (`fifa_diff` y sus dos interacciones con la forma) y dos —las tasas de penales— se agregan sobre todo el histórico antes del bucle walk-forward, así que un partido de 2001 recibe una tasa calculada con tandas de hasta 2026. Las métricas publicadas son un techo optimista contaminado por las cinco, y su calibración no mejoró ninguna. Todo esto se dice en el sitio, en primera persona, con lo que costaría arreglarlo.

**Regla de conteo:** una sola regla de conteo de líneas aplicada idéntica a los tres proyectos, declarada en la ficha técnica de cada uno. Cada cifra dice qué incluye («pruebas incluidas», «incluye componentes vendorizados», «merges incluidos»).

**Los repositorios de los proyectos no se modifican desde el portafolio.** Se leen y se ejecutan en local para contar y capturar; ningún cambio de este sitio se hace en ellos.

## Brand Commitments

Nombre: **Juan Castillo**. Dominio: `juank.tech`. GitHub: `JuanKsPty`.

Contacto: `juandcp.dev@gmail.com` · `(+507) 6828-1651` · `linkedin.com/in/juancastillopinto`.

Voz: primera persona, declarativa, específica. Nunca reflexivo impersonal (`Decidí`, no `Se decidió`) — un portfolio donde nadie es el agente se lee como un informe.

Prohibido en todo el sitio: `apasionado por la tecnología`, `soluciones innovadoras`, `siempre aprendiendo`, `problem solver`, `arquitecto` en cualquier forma.

Identidad (en curso): monograma **JC** + wordmark «Juan Castillo». Sustituye al favicon por defecto y al texto «J. Castillo» de la cabecera. Sin fotos de Juan ni caras generadas: el avatar es el monograma.

## Evidence on Hand

**chenchén** (`github.com/JuanKsPty/chenchen`, cifras en `dccfdbb`; en producción en `chenchen.juank.tech` para uso propio, con registro abierto) — Go 1.26 + chi + pgx + PostgreSQL 17 + React 19 (Vite 6, Tailwind 4, TanStack Query); asistente de IA sobre MCP en el mismo binario, con el SDK de Anthropic para Go. Finanzas personales para Panamá, solo USD: refleja los estados de cuenta que el banco ya imprimió, una fila por línea impresa junto al saldo impreso, y dice dónde una cuenta deja de cuadrar con su banco. No mueve dinero. El modelo de solo Postgres es una decisión registrada en el ADR 0001 del repo, con la alternativa descartada y su razón. 21.128 líneas de Go en 112 archivos (5.096 son de pruebas), 21.035 de TypeScript en 145 archivos (3.047 son componentes shadcn vendorizados), 154 funciones de prueba de Go con `go test -race` contra un Postgres 17 real en CI y 0 pruebas en la web, 4 trabajos de CI, 4 servicios en `docker-compose.yml`, 18 tablas en 13 migraciones, 14 herramientas MCP (9 de lectura y 5 que proponen; ninguna escribe, el usuario aplica). 83 commits en `main`, 17 merges incluidos, de agosto a octubre de 2026 en 10 días con commits. Los 160 MiB de la API y los ~2,3 GiB del diseño anterior son reservas de memoria, no mediciones; el «25–35 % más de código» de la alternativa descartada es una estimación del ADR. **Brechas:** web sin pruebas ni E2E; 00011 destructiva y sin vuelta atrás; limitador de tasa en memoria, por proceso; solo USD y tres instituciones; sin registry de imágenes; el repo no trae scheduler para la sincronización con IBKR.

**loklflow** (`github.com/JuanKsPty/loklflow`, cifras en `0fd6ac2`) — NestJS 11 + TypeORM + Postgres 16 + Next.js 16 + React 19 + Socket.io; Service Worker + IndexedDB (Dexie) en el dispositivo. Operación de restaurante: comandas, cocina (KDS), plano, inventario, venta de mostrador, cierre de caja y permisos por rol. La resiliencia no depende de dónde esté el servidor sino del dispositivo: mesero (`/waiter`), cocina (`/kitchen`) y caja (`/pos`) siguen trabajando sin enlace contra una cola local. 57.601 líneas de TypeScript en 675 archivos versionados (pruebas incluidas), 30 tablas en 12 migraciones, 123 operaciones de API en 22 controladores, 51 pantallas, 30 permisos y 5 roles, 44 pruebas E2E de Playwright en 8 archivos y 2 configuraciones (lo que lista el runner, sin los 5 pasos que preparan sesiones), 3 trabajos de CI, 0 líneas que se conecten a Redis. 675 pruebas unitarias en 52 archivos y 395 de integración en 25, contra un Postgres real (totales del runner). 115 commits, 10 merges incluidos, del 21 de mayo al 26 de agosto de 2026. **Desplegado** en `loklflow.juank.tech` sobre Dokploy autoalojado tras Traefik, cerrado por sesión. **Brechas:** el dinero necesita red; Redis declarado y sin uso; un solo establecimiento y sin jobs; sin sincronización con la nube ni respaldo automático; `trust proxy` sin configurar detrás de Traefik.

**mundial-2026-ml** (`/Users/juank/dev/mundial-2026-ml`) — Python 3.12, scikit-learn, Dixon-Coles, Monte Carlo. 49.509 filas (49.506 con marcador; 3 son fixtures del Mundial 2026 sin resultado), 25.444 filas modeladas, 7.797 de prueba. accuracy 0,5996 · log-loss 0,8793 · Brier 0,5166 · RPS 0,1717 · marcador exacto 0,1299. Tres gráficas existentes. Origen: materia de Programación, FISC, UTP.

**mi-cartera** — mención de una línea, nunca caso de estudio.

**Trabajo profesional:** ERP ISJUP (Nx 21.6.4, Module Federation, 14 remotes en 2 shells, Next 15.2.9 / React 19; API .NET 8 Clean Architecture, EF Core 8, SQL Server, Hangfire, MediatR, SignalR, ~22 módulos). Plataforma ECO-LDC (Turborepo 2.8, Next 16.2.4). Microservicios en Go 1.24 con gRPC. Microservicios en Java/Quarkus. Todo código privado de cliente.

**Fuente del CV:** documento LaTeX en español provisto por el usuario. La versión en inglés se produce traduciendo los bloques de contenido sobre el mismo preámbulo.

**Ausencias que el trabajo futuro no debe fabricar:** no hay medidas de rendimiento ni Lighthouse en ningún proyecto, no hay benchmarks de latencia o throughput, no hay mediciones de memoria (las cifras de chenchén son reservas y límites), no hay testimonios ni clientes citables, no hay cifra medida para la reducción de costos de infraestructura mencionada en el CV, y no hay datos de demostración públicos en chenchén. Las pruebas end-to-end existen solo en loklflow (44 de Playwright); chenchén y mundial-2026-ml no tienen.

## Product Principles

1. **Toda afirmación es verificable, o no se hace.** Cada cifra se traza a un archivo. Si no se puede comprobar, no aparece.
2. **La decisión es el contenido, no la tecnología.** Un caso abre con una restricción y cierra con el stack al pie. La alternativa descartada y la razón por la que perdió valen más que la que se eligió.
3. **Declarar la brecha antes de que la encuentren.** Lo que no está construido se dice en primera persona, con lo que costaría y qué haría cambiar de opinión. Se ubica después de haber ganado credibilidad, nunca como descargo inicial.
4. **Honestidad sobre el nivel de uso.** Ninguna tecnología aparece sin decir si se usa a diario en producción, ocasionalmente, solo en proyectos propios, o solo se estudió.
5. **La robótica es una afirmación sobre cómo trabaja, no una vitrina.** Segundo lugar mundial en RoboCupJunior 2023 se presenta en pasado, fechado, y convertido en lo que de verdad demuestra: integrarse con un sistema ajeno bajo presión de tiempo.

## Accessibility & Inclusion

Contenido denso y largo leído a menudo en móvil: el cuerpo de texto tiene que ser cómodo a longitud de artículo en pantalla pequeña. Los bloques de código y las tablas hacen scroll dentro de su propio contenedor; el body nunca scrollea en horizontal. Las páginas de caso de estudio siguen completamente legibles con JavaScript desactivado, y cada diagrama interactivo muestra su estado final sin él; con JS, se maneja entero con teclado y respeta el movimiento reducido. Los diagramas necesitan alternativa textual, porque cargan argumento y no decoración. Claro y oscuro, ambos deliberados.
