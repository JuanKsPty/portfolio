import type { Locale } from '../i18n/config';

interface StackLevel {
  level: string;
  items: string[];
  evidence: string;
}

interface Job {
  org: string;
  role: string;
  period: string;
  bullets: string[];
}

interface Profile {
  name: string;
  role: string;
  place: string;
  /** La tesis. `code` marca el fragmento que va en tipografía de código:
   *  dice en un glifo qué clase de escritura sigue. */
  thesisBefore: string;
  thesisCode: string;
  thesisAfter: string;
  /** El resumen de una línea para la portada. La portada resume; la
   *  página de Sobre mí es la que entra en detalle. */
  byDayLine: string;
  roboticsLine: string;
  roboticsTitle: string;
  roboticsBody: string[];
  stack: StackLevel[];
  jobs: Job[];
  /** El trabajo profesional es código privado de cliente: se caracteriza
   *  por tecnología y escala, nunca con enlaces ni capturas. */
  clientNote: string;
  aboutBody: string[];
}

/* VOZ, heredada de PRODUCT.md y corregida aquí: primera persona siempre.
   La versión anterior escribía la robótica y el historial laboral en
   tercera —«Compitió», «Asigna tareas», «Lideró la refactorización»—, en
   un sitio donde todo lo demás va en primera. Un portfolio donde nadie es
   el agente se lee como un informe sobre otra persona. */

const es: Profile = {
  name: 'Juan Castillo',
  role: 'Desarrollador fullstack',
  place: 'Ciudad de Panamá',

  thesisBefore: 'La regla que importa la hace cumplir la base de datos, no un ',
  thesisCode: 'if',
  thesisAfter:
    ' que alguien olvida al añadir la ruta siguiente. Escribo el backend y la pantalla que lo usa.',

  byDayLine:
    'Microfrontends con Nx y Module Federation —catorce remotos sobre dos shells— contra una API .NET 8 con unos veintidós módulos. Asigno tareas, reviso los PR y superviso los despliegues.',

  roboticsLine:
    'Competí en robótica por Panamá en 2017, 2019 y 2023. En RoboCupJunior 2023 quedamos segundos del mundo en RescueLine SuperTeam, con un aliado que nos asignaron el mismo día de la carrera.',

  roboticsTitle: 'Siete años antes de esto ya depuraba contra un cronómetro',
  roboticsBody: [
    'Competí tres veces representando a Panamá: Olimpiadas de Robótica STEAM 2017, WRO Regular B 2019 en Hungría, y RoboCupJunior 2023 en Francia. En 2023 fuimos campeones nacionales y, en la modalidad SuperTeam de RescueLine, quedamos segundos del mundo junto al equipo de Japón.',
    'Lo que me quedó de eso no es el puesto. SuperTeam funciona así: te asignan un aliado de otro país el mismo día de la competencia, y los dos robots tienen que resolver la pista juntos. No eliges con quién trabajas, no acordaste nada por adelantado, y tienes unas horas para entender el diseño de alguien con quien no compartes idioma y decidir qué parte del tuyo cede. Fue la primera vez que trabajé contra una interfaz que no diseñé yo, con un plazo que no se movía. Es la misma habilidad que uso ahora leyendo el ERP de un cliente.',
  ],

  // Ninguna tecnología aparece sin decir cuánto la uso de verdad. Una
  // lista sin agrupar es lo menos creíble de un portfolio: todo lector
  // sabe que algo de ahí es aspiracional y no puede saber qué.
  stack: [
    {
      level: 'Todos los días, en producción',
      items: [
        'TypeScript',
        'React',
        'Next.js',
        'Nx',
        'Module Federation',
        'C# / .NET 8',
        'EF Core 8',
        'SQL Server',
        'Docker',
      ],
      evidence:
        'El ERP de un cliente: Nx con Module Federation, catorce remotos sobre dos shells, contra una API .NET 8 en arquitectura limpia con unos veintidós módulos.',
    },
    {
      level: 'En producción, pero menos seguido',
      items: [
        'Go',
        'gRPC',
        'Java / Quarkus',
        'Turborepo',
        'PostgreSQL',
        'Python',
        'SignalR',
        'Hangfire',
        'MediatR',
        'Apache Superset',
        'FastAPI',
        'GCP',
      ],
      evidence:
        'Microservicios en Go con gRPC y en Quarkus; un segundo monorepo con Turborepo; los ETL y los tableros de la pasantía.',
    },
    {
      level: 'En proyectos míos, con el código abierto',
      items: [
        'TigerBeetle',
        'NestJS',
        'TypeORM',
        'MCP',
        'Socket.io',
        'Tailwind',
        'Vite',
        'scikit-learn',
        'pandas',
        'Streamlit',
        'GitHub Actions',
        'Jest',
        'Vitest',
      ],
      evidence: 'Los tres casos de este sitio. Cada uno enlaza a su repositorio.',
    },
    {
      level: 'Estudiado y certificado, sin producción todavía',
      items: ['AWS Cloud Foundations', 'AWS Cloud Developing', 'Samsung Innovation Campus'],
      evidence: 'Credenciales verificables en Credly; 200 horas en el programa de Samsung.',
    },
  ],

  jobs: [
    {
      org: 'EduPan S.A.',
      role: 'Desarrollador de Software',
      period: 'Mar 2025 — Actualidad',
      bullets: [
        'Reparto el trabajo del equipo, reviso y apruebo los pull requests, y superviso lo que sale a producción.',
        'Me siento con los clientes a levantar requerimientos, hacer homologaciones técnicas, decir si algo es viable a nivel de código y poner los plazos.',
        'Lideré la refactorización de una aplicación Next.js en producción: la migré a un monorepo con Turborepo y contribuí a optimizaciones que bajaron el costo de infraestructura en la nube.',
        'Backend en microservicios: Go con gRPC, Java con Quarkus y C# con .NET.',
      ],
    },
    {
      org: 'EduPan S.A.',
      role: 'Desarrollador Web Junior (pasante)',
      period: 'Ene 2025 — Mar 2025',
      bullets: [
        'Scripts ETL en Python para transformar y preparar datos.',
        'Tableros internos con Apache Superset.',
        'Una API interna con FastAPI, más QA de servicios y documentación técnica.',
      ],
    },
  ],

  clientNote:
    'Todo eso es código privado de cliente. Lo describo por su tecnología y su escala, sin enlaces, sin fragmentos y sin capturas. Lo que sí puedes abrir son los tres casos de este sitio, con su código.',

  aboutBody: [
    'Estudio Ingeniería de Sistemas de Información Gerencial en la Universidad Tecnológica de Panamá, y en paralelo cursé el Técnico en Desarrollo Web en la Universidad Católica Santa María La Antigua.',
    'Escribo casos en vez de tarjetas de proyecto porque una lista de tecnologías no dice si alguien sabe decidir. Cada caso nombra la alternativa que descarté y la razón concreta por la que perdió, y declara lo que todavía no está construido antes de que lo encuentres tú. Cada cifra se rastrea a un archivo y una línea.',
  ],
};

const en: Profile = {
  name: 'Juan Castillo',
  role: 'Fullstack developer',
  place: 'Panama City',

  thesisBefore: 'The rule that matters is enforced by the database, not by an ',
  thesisCode: 'if',
  thesisAfter:
    ' that someone forgets when they add the next route. I write the backend and the screen that uses it.',

  byDayLine:
    'Microfrontends on Nx and Module Federation — fourteen remotes across two shells — against a .NET 8 API with around twenty-two modules. I hand out the work, review the PRs and oversee what ships.',

  roboticsLine:
    'I competed in robotics for Panama in 2017, 2019 and 2023. At RoboCupJunior 2023 we placed second in the world in RescueLine SuperTeam, with an ally assigned to us on the morning of the run.',

  roboticsTitle: 'Seven years before this I was already debugging against a stopwatch',
  roboticsBody: [
    'I competed three times representing Panama: STEAM Robotics Olympics 2017, WRO Regular B 2019 in Hungary, and RoboCupJunior 2023 in France. In 2023 we won the national and, in the RescueLine SuperTeam category, placed second in the world alongside the team from Japan.',
    'What stayed with me is not the placing. SuperTeam works like this: you are assigned an ally from another country on the day of the competition, and both robots have to solve the course together. You do not choose who you work with, nothing was agreed in advance, and you have a few hours to understand the design of someone you share no language with and decide which part of yours gives way. It was the first time I worked against an interface I did not design, on a deadline that would not move. It is the same skill I use now reading a client ERP.',
  ],

  stack: [
    {
      level: 'Every day, in production',
      items: [
        'TypeScript',
        'React',
        'Next.js',
        'Nx',
        'Module Federation',
        'C# / .NET 8',
        'EF Core 8',
        'SQL Server',
        'Docker',
      ],
      evidence:
        'A client ERP: Nx with Module Federation, fourteen remotes across two shells, against a .NET 8 clean-architecture API with around twenty-two modules.',
    },
    {
      level: 'In production, but less often',
      items: [
        'Go',
        'gRPC',
        'Java / Quarkus',
        'Turborepo',
        'PostgreSQL',
        'Python',
        'SignalR',
        'Hangfire',
        'MediatR',
        'Apache Superset',
        'FastAPI',
        'GCP',
      ],
      evidence:
        'Microservices in Go with gRPC and in Quarkus; a second monorepo on Turborepo; the ETL and dashboard work from my internship.',
    },
    {
      level: 'In my own projects, with the source open',
      items: [
        'TigerBeetle',
        'NestJS',
        'TypeORM',
        'MCP',
        'Socket.io',
        'Tailwind',
        'Vite',
        'scikit-learn',
        'pandas',
        'Streamlit',
        'GitHub Actions',
        'Jest',
        'Vitest',
      ],
      evidence: 'The three cases on this site. Each one links to its repository.',
    },
    {
      level: 'Studied and certified, not in production yet',
      items: ['AWS Cloud Foundations', 'AWS Cloud Developing', 'Samsung Innovation Campus'],
      evidence: 'Credentials verifiable on Credly; 200 hours in the Samsung program.',
    },
  ],

  jobs: [
    {
      org: 'EduPan S.A.',
      role: 'Software Developer',
      period: 'Mar 2025 — Present',
      bullets: [
        'I hand out the team’s work, review and approve the pull requests, and oversee what goes to production.',
        'I sit with clients to gather requirements, run technical alignment, say whether something is feasible at code level, and set the timelines.',
        'I led the refactor of a production Next.js application: I migrated it to a Turborepo monorepo and contributed to optimizations that brought cloud infrastructure cost down.',
        'Backend microservices: Go with gRPC, Java with Quarkus and C# with .NET.',
      ],
    },
    {
      org: 'EduPan S.A.',
      role: 'Junior Web Developer (intern)',
      period: 'Jan 2025 — Mar 2025',
      bullets: [
        'ETL scripts in Python to transform and prepare data.',
        'Internal dashboards with Apache Superset.',
        'An internal API with FastAPI, plus service QA and technical documentation.',
      ],
    },
  ],

  clientNote:
    'All of that is private client code. I describe it by its technology and its scale, with no links, no snippets and no screenshots. What you can open are the three cases on this site, with their source.',

  aboutBody: [
    'I study Management Information Systems Engineering at Universidad Tecnológica de Panamá, and alongside it I took a Technical Certificate in Web Development at Universidad Católica Santa María La Antigua.',
    'I write cases instead of project cards because a list of technologies says nothing about whether someone can decide. Every case names the alternative I rejected and the concrete reason it lost, and declares what is not built yet before you find it yourself. Every figure traces back to a file and a line.',
  ],
};

export const PROFILE: Record<Locale, Profile> = { es, en };
