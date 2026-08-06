# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (elección del usuario). Salida estática, MDX para los casos de estudio, islas React solo donde hay interacción real. Bilingüe ES/EN con el i18n nativo de Astro. Deploy en Vercel — elegido sobre Cloudflare Pages porque el apex de `juank.tech` está en nameservers de Hostinger con un wildcard, y migrar la zona pondría en riesgo `corebank.juank.tech`, que corre en un VPS aparte.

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

Los tres casos de estudio son proyectos reales con código público. Dos entornos están en marcha: la demo de corebank en `corebank.juank.tech`, abierta, y loklflow en `loklflow.juank.tech`, desplegado y cerrado por sesión (cualquiera con la URL llega al login; no hay credenciales de demo publicadas). El panel de despliegue y sus webhooks no se publican en ninguna parte. El trabajo profesional (ERP para ISJUP, plataforma ECO-LDC) es código privado de cliente: se puede caracterizar por tecnologías y escala, nunca con enlaces, fragmentos ni capturas con datos reales.

## Capabilities and Constraints

**Contenido confirmado:** hero, tres casos de estudio con página de detalle, índice de proyectos, stack agrupado por nivel de uso real, experiencia profesional, logros de robótica, CV descargable en ES y EN, contacto.

**Sin sección de notas ni blog.** Decisión explícita: ninguna sección, ninguna ruta, nada oculto a la espera de un primer post.

**Sin formulario de contacto.** Correo, LinkedIn y GitHub directos.

**No existe ni una captura de pantalla previa** en ninguno de los tres proyectos. Se producen capturando las apps reales. La imaginería del sitio son artefactos de ingeniería: diagramas hechos a mano, cifras verificables, comentarios de código citados como evidencia.

**Restricción editorial dura, no negociable:** el sitio no afirma capacidades que el código no tenga. Dos casos exigen decir explícitamente lo que falta — loklflow tiene el contrato de idempotencia construido y probado pero **no** el runtime sin conexión (ni base de datos local, ni Service Worker, ni cola de sincronización; sus 42 pantallas son Server Components, así que hoy no renderiza sin servidor), y Redis está declarado con cero código que se conecte. mundial-2026-ml tiene fuga de datos real en **cinco** de sus catorce variables, de dos tipos distintos: tres arrastran el snapshot FIFA de 2026 (`fifa_diff` y sus dos interacciones con la forma) y dos —las tasas de penales— se agregan sobre todo el histórico antes del bucle walk-forward, así que un partido de 2001 recibe una tasa calculada con tandas de hasta 2026. Las métricas publicadas son un techo optimista contaminado por las cinco, y su calibración no mejoró ninguna. Ambas cosas se dicen en el sitio, en primera persona, con lo que costaría arreglarlas.

**Regla de conteo:** una sola regla de conteo de líneas aplicada idéntica a los tres proyectos, declarada en la ficha técnica de cada uno.

**corebank no se modifica** en este trabajo (decisión del usuario). Existe una lista de pendientes de ese repo, entregada aparte.

## Brand Commitments

Nombre: **Juan Castillo**. Dominio: `juank.tech`. GitHub: `JuanKsPty`.

Contacto: `juandcp.dev@gmail.com` · `(+507) 6828-1651` · `linkedin.com/in/juancastillopinto`.

Voz: primera persona, declarativa, específica. Nunca reflexivo impersonal (`Decidí`, no `Se decidió`) — un portfolio donde nadie es el agente se lee como un informe.

Prohibido en todo el sitio: `apasionado por la tecnología`, `soluciones innovadoras`, `siempre aprendiendo`, `problem solver`, `arquitecto` en cualquier forma.

## Evidence on Hand

**corebank** (`/Users/juank/dev/corebank`, `github.com/JuanKsPty/corebank`, demo en vivo) — Go 1.26 + TigerBeetle 0.17.9 + Postgres 17 + React 19; ledger de doble entrada, asistente de IA sobre MCP. 14.489 líneas de Go, 9.676 de TypeScript, 87 funciones de prueba, `go test -race` en CI, 4 trabajos de CI, 6 servicios en `docker-compose.yml`. 36 commits, 3–4 de agosto de 2026. Cero columnas de saldo en el esquema, que tiene 9 tablas. **Brecha sin declarar hasta ahora:** las 87 pruebas son todas de Go; la SPA de 9.676 líneas no tiene ninguna, sólo typecheck y build en CI.

**loklflow** (`/Users/juank/dev/loklflow`) — NestJS 11 + TypeORM + Postgres 16 + Next.js 16 + Socket.io; operación de restaurante con el servidor dentro del establecimiento. 27.931 líneas en 420 archivos versionados, 26 tablas creadas (el modelo documenta 31), 94 operaciones de API en 19 controladores, 42 pantallas, 30 permisos, 6 migraciones, 164 pruebas unitarias y 79 de integración contra un Postgres real con migraciones desde cero. **Desplegado** en `loklflow.juank.tech` sobre Dokploy autoalojado, cerrado por sesión. La instancia viva es remota, así que es exactamente el modo de fallo que el caso describe: sin runtime sin conexión y con 42 pantallas Server Components, si se cae el enlace deja de renderizar.

**mundial-2026-ml** (`/Users/juank/dev/mundial-2026-ml`) — Python 3.12, scikit-learn, Dixon-Coles, Monte Carlo. 49.509 filas (49.506 con marcador; 3 son fixtures del Mundial 2026 sin resultado), 25.444 filas modeladas, 7.797 de prueba. accuracy 0,5996 · log-loss 0,8793 · Brier 0,5166 · RPS 0,1717 · marcador exacto 0,1299. Tres gráficas existentes. Origen: materia de Programación, FISC, UTP.

**mi-cartera** — mención de una línea, nunca caso de estudio.

**Trabajo profesional:** ERP ISJUP (Nx 21.6.4, Module Federation, 14 remotes en 2 shells, Next 15.2.9 / React 19; API .NET 8 Clean Architecture, EF Core 8, SQL Server, Hangfire, MediatR, SignalR, ~22 módulos). Plataforma ECO-LDC (Turborepo 2.8, Next 16.2.4). Microservicios en Go 1.24 con gRPC. Microservicios en Java/Quarkus. Todo código privado de cliente.

**Fuente del CV:** documento LaTeX en español provisto por el usuario. La versión en inglés se produce traduciendo los bloques de contenido sobre el mismo preámbulo.

**Ausencias que el trabajo futuro no debe fabricar:** no hay capturas previas, no hay medidas de rendimiento ni Lighthouse en ningún proyecto, no hay benchmarks de latencia o throughput, no hay testimonios ni clientes citables, no hay cifra medida para la reducción de costos de infraestructura mencionada en el CV, y no hay pruebas end-to-end en ninguno de los tres proyectos.

## Product Principles

1. **Toda afirmación es verificable, o no se hace.** Cada cifra se traza a un archivo. Si no se puede comprobar, no aparece.
2. **La decisión es el contenido, no la tecnología.** Un caso abre con una restricción y cierra con el stack al pie. La alternativa descartada y la razón por la que perdió valen más que la que se eligió.
3. **Declarar la brecha antes de que la encuentren.** Lo que no está construido se dice en primera persona, con lo que costaría y qué haría cambiar de opinión. Se ubica después de haber ganado credibilidad, nunca como descargo inicial.
4. **Honestidad sobre el nivel de uso.** Ninguna tecnología aparece sin decir si se usa a diario en producción, ocasionalmente, solo en proyectos propios, o solo se estudió.
5. **La robótica es una afirmación sobre cómo trabaja, no una vitrina.** Segundo lugar mundial en RoboCupJunior 2023 se presenta en pasado, fechado, y convertido en lo que de verdad demuestra: integrarse con un sistema ajeno bajo presión de tiempo.

## Accessibility & Inclusion

Contenido denso y largo leído a menudo en móvil: el cuerpo de texto tiene que ser cómodo a longitud de artículo en pantalla pequeña. Los bloques de código y las tablas hacen scroll dentro de su propio contenedor; el body nunca scrollea en horizontal. Las páginas de caso de estudio siguen completamente legibles con JavaScript desactivado. Los diagramas necesitan alternativa textual, porque cargan argumento y no decoración. Claro y oscuro, ambos deliberados.
