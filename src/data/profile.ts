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
  /** La tesis, como campo de descripción de tarea. `code` marca el
   *  fragmento que va en tipografía de código: dice en un glifo qué clase
   *  de escritura sigue. */
  thesisBefore: string;
  thesisCode: string;
  thesisAfter: string;
  /** Una línea alta, en pasado y fechada, con el pivote inmediato. */
  roboticsLine: string;
  roboticsTitle: string;
  roboticsBody: string[];
  stack: StackLevel[];
  jobs: Job[];
  /** El trabajo profesional es código privado de cliente: se caracteriza
   *  por tecnología y escala, nunca con enlaces ni capturas. */
  clientNote: string;
  aboutLead: string;
  aboutBody: string[];
}

const es: Profile = {
  name: 'Juan Castillo',
  role: 'Desarrollador fullstack',
  place: 'Ciudad de Panamá',

  thesisBefore: 'Construyo sistemas donde la regla que importa la hace cumplir la base de datos, no un ',
  thesisCode: 'if',
  thesisAfter:
    ' que alguien puede olvidar al añadir la ruta siguiente. Backend y la pantalla que lo usa, en Go, TypeScript, C# y Python.',

  roboticsLine:
    'Compitió en robótica representando a Panamá en 2017, 2019 y 2023; en RoboCupJunior 2023 llegó a segundo del mundo en RescueLine SuperTeam. Lo que sigue es lo que construye ahora.',

  roboticsTitle: 'Siete años antes de esto ya estaba depurando contra un cronómetro',
  roboticsBody: [
    'Compitió tres veces representando a Panamá: Olimpiadas de Robótica STEAM 2017, WRO Regular B 2019 en Hungría, y RoboCupJunior 2023 en Francia. En 2023 el equipo fue campeón nacional y, en la modalidad SuperTeam de RescueLine, quedó segundo del mundo junto al equipo de Japón.',
    'Lo que se queda de eso no es el puesto. SuperTeam funciona así: te asignan un aliado de otro país el mismo día de la competencia, y los dos robots tienen que resolver la pista juntos. No eliges con quién trabajas, no acordaste nada por adelantado, y tienes unas horas para entender el diseño de alguien con quien no compartes idioma y decidir qué parte del tuyo cede. Fue la primera vez que trabajé contra una interfaz que no diseñé yo, con un plazo que no se movía. Es la misma habilidad que uso ahora leyendo el ERP de un cliente.',
  ],

  // Ninguna tecnología aparece sin su nivel de uso real. Una lista sin
  // agrupar es el elemento menos creíble de un portfolio de desarrollador,
  // porque todo lector sabe que algo es aspiracional y no puede saber qué.
  stack: [
    {
      level: 'A diario, en producción',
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
        'ERP de cliente: Nx con Module Federation, 14 remotos sobre dos shells, contra una API .NET 8 en arquitectura limpia con unos 22 módulos.',
    },
    {
      level: 'En producción, con menos frecuencia',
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
        'Microservicios en Go con gRPC y en Quarkus; un segundo monorepo con Turborepo; los ETL y los dashboards del periodo de pasantía.',
    },
    {
      level: 'En proyectos propios, con código que se puede leer',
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
      evidence: 'Los tres casos de arriba. Cada uno enlaza a su repositorio.',
    },
    {
      level: 'Formación certificada, sin uso en producción',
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
        'Asigna tareas a un equipo de desarrolladores, revisa y aprueba pull requests, y supervisa despliegues a producción.',
        'Participa en reuniones con clientes para levantamiento de requerimientos, homologaciones técnicas, evaluación de viabilidad a nivel de código y definición de plazos.',
        'Lideró la refactorización de una aplicación Next.js en producción, migrándola a un monorepo con Turborepo y contribuyendo a optimizaciones que redujeron el costo de infraestructura en la nube.',
        'Backend en microservicios con Go y gRPC, Java con Quarkus, y C# con .NET.',
      ],
    },
    {
      org: 'EduPan S.A.',
      role: 'Desarrollador Web Junior (Pasante)',
      period: 'Ene 2025 — Mar 2025',
      bullets: [
        'Scripts ETL en Python para transformación y preparación de datos.',
        'Dashboards internos con Apache Superset.',
        'Una API interna con FastAPI, más QA de servicios y documentación técnica.',
      ],
    },
  ],

  clientNote:
    'El trabajo profesional es código privado de cliente: aquí se describe por su tecnología y su escala, sin enlaces, sin fragmentos y sin capturas.',

  aboutLead:
    'De día: microfrontends y APIs .NET en un ERP universitario en producción. Fuera de eso: un banco con ledger de doble entrada, un sistema de restaurante que corre sin nube, y un modelo de predicción con su fuga documentada.',

  aboutBody: [
    'Estudio Ingeniería de Sistemas de Información Gerencial en la Universidad Tecnológica de Panamá, y antes hice el Técnico en Desarrollo Web en la Universidad Católica Santa María La Antigua.',
    'Escribo casos de estudio en vez de tarjetas de proyecto porque una lista de tecnologías no dice si alguien sabe decidir. Cada caso de este sitio nombra la alternativa que descarté y la razón concreta por la que perdió, y declara lo que no está construido antes de que lo encuentres tú. Las cifras se pueden rastrear a un archivo y una línea.',
  ],
};

const en: Profile = {
  name: 'Juan Castillo',
  role: 'Fullstack developer',
  place: 'Panama City',

  thesisBefore:
    'I build systems where the rule that matters is enforced by the database, not by an ',
  thesisCode: 'if',
  thesisAfter:
    ' that someone can forget when they add the next route. The backend and the screen that uses it, in Go, TypeScript, C# and Python.',

  roboticsLine:
    'Competed in robotics for Panama in 2017, 2019 and 2023; at RoboCupJunior 2023 the team placed second in the world in RescueLine SuperTeam. What follows is what he builds now.',

  roboticsTitle: 'Seven years before this I was already debugging against a stopwatch',
  roboticsBody: [
    'Competed three times representing Panama: STEAM Robotics Olympics 2017, WRO Regular B 2019 in Hungary, and RoboCupJunior 2023 in France. In 2023 the team won the national and, in the RescueLine SuperTeam category, placed second in the world alongside the team from Japan.',
    'What stays with me is not the placing. SuperTeam works like this: you are assigned an ally from another country on the day of the competition, and both robots have to solve the course together. You do not choose who you work with, nothing was agreed in advance, and you have a few hours to understand the design of someone you share no language with and decide which part of yours gives way. It was the first time I worked against an interface I did not design, on a deadline that would not move. It is the same skill I use now reading a client’s ERP.',
  ],

  stack: [
    {
      level: 'Daily, in production',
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
        'Client ERP: Nx with Module Federation, 14 remotes across two shells, against a .NET 8 clean-architecture API with around 22 modules.',
    },
    {
      level: 'In production, less often',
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
        'Microservices in Go with gRPC and in Quarkus; a second monorepo on Turborepo; the ETL and dashboard work from the internship period.',
    },
    {
      level: 'In my own projects, with code you can read',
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
      evidence: 'The three cases above. Each one links to its repository.',
    },
    {
      level: 'Certified training, not used in production',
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
        'Assigns tasks to a team of developers, reviews and approves pull requests, and oversees production deployments.',
        'Takes part in client meetings for requirements gathering, technical alignment, code-level feasibility assessment, and timeline definition.',
        'Led the refactor of a production Next.js application, migrating it to a Turborepo monorepo and contributing to optimizations that reduced cloud infrastructure cost.',
        'Backend microservices in Go with gRPC, Java with Quarkus, and C# with .NET.',
      ],
    },
    {
      org: 'EduPan S.A.',
      role: 'Junior Web Developer (Intern)',
      period: 'Jan 2025 — Mar 2025',
      bullets: [
        'ETL scripts in Python for data transformation and preparation.',
        'Internal dashboards with Apache Superset.',
        'An internal API with FastAPI, plus service QA and technical documentation.',
      ],
    },
  ],

  clientNote:
    'The professional work is private client code: it is described here by its technology and its scale, with no links, no snippets and no screenshots.',

  aboutLead:
    'By day: microfrontends and .NET APIs on a university ERP in production. Outside that: a bank with a double-entry ledger, a restaurant system that runs without the cloud, and a prediction model with its data leak documented.',

  aboutBody: [
    'I study Management Information Systems Engineering at Universidad Tecnológica de Panamá, and before that completed a Technical Certificate in Web Development at Universidad Católica Santa María La Antigua.',
    'I write case studies instead of project cards because a list of technologies says nothing about whether someone can decide. Every case on this site names the alternative I rejected and the concrete reason it lost, and declares what is not built before you find it yourself. The figures trace back to a file and a line.',
  ],
};

export const PROFILE: Record<Locale, Profile> = { es, en };
