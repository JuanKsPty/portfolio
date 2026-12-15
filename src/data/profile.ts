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
  /** La tesis. `code` marca un fragmento opcional en tipografía de
   *  código; vacío, la frase va entera en `thesisBefore`. */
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

  thesisBefore:
    'Diseño, construyo y despliego sistemas de principio a fin.',
  thesisCode: '',
  thesisAfter: '',

  byDayLine:
    'Microfrontends con Nx y Module Federation (catorce remotos sobre dos shells) contra una API .NET 8 con unos veintidós módulos. Asigno tareas, reviso los PR y superviso los despliegues.',

  roboticsLine:
    'Practiqué y competí en robótica desde quinto hasta duodécimo grado. Mi mayor logro: segundo lugar mundial en RoboCupJunior 2023, en RescueLine SuperTeam. Hoy sigo compitiendo, ahora en hackatones.',

  roboticsTitle: 'Desde quinto grado, compitiendo y construyendo',
  roboticsBody: [
    'Desde pequeño me ha fascinado competir y construir cosas, y la robótica me dio las dos. Practiqué y competí en robótica desde quinto hasta duodécimo grado.',
    'Representé a Panamá tres veces: Olimpiadas de Robótica STEAM 2017, WRO Regular B 2019 en Hungría y RoboCupJunior 2023 en Francia. Mi mayor logro llegó en 2023: fuimos campeones nacionales y quedamos segundos del mundo en RescueLine SuperTeam, junto al equipo de Japón.',
    'Hoy esas ganas las llevo a los hackatones: sigo compitiendo, ahora con software.',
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
        'NestJS',
        'TypeORM',
        'MCP',
        'Socket.io',
        'Tailwind',
        'Vite',
        'GitHub Actions',
        'Jest',
        'Vitest',
      ],
      evidence: 'Los dos casos de este sitio. Cada uno enlaza a su repositorio.',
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
    'Todo eso es código privado de cliente. Lo describo por su tecnología y su escala, sin enlaces, sin fragmentos y sin capturas. Lo que sí puedes abrir son los dos casos de este sitio, con su código.',

  aboutBody: [
    'Estudio Ingeniería de Sistemas de Información Gerencial en la Universidad Tecnológica de Panamá, y en paralelo cursé el Técnico en Desarrollo Web en la Universidad Católica Santa María La Antigua.',
    'Cada proyecto de este sitio dice qué es, para qué sirve, cómo está construido y con qué, y enlaza a su código.',
  ],
};

const en: Profile = {
  name: 'Juan Castillo',
  role: 'Fullstack developer',
  place: 'Panama City',

  thesisBefore:
    'I design, build and deploy systems end to end.',
  thesisCode: '',
  thesisAfter: '',

  byDayLine:
    'Microfrontends on Nx and Module Federation (fourteen remotes across two shells) against a .NET 8 API with around twenty-two modules. I hand out the work, review the PRs and oversee what ships.',

  roboticsLine:
    'I trained and competed in robotics from fifth to twelfth grade. My biggest result: second in the world at RoboCupJunior 2023, in RescueLine SuperTeam. I still compete today, now at hackathons.',

  roboticsTitle: 'Since fifth grade, competing and building',
  roboticsBody: [
    'Since I was a kid I have been fascinated by competing and by building things, and robotics gave me both. I trained and competed in robotics from fifth to twelfth grade.',
    'I represented Panama three times: STEAM Robotics Olympics 2017, WRO Regular B 2019 in Hungary and RoboCupJunior 2023 in France. My biggest result came in 2023: we won the national and placed second in the world in RescueLine SuperTeam, alongside the team from Japan.',
    'Today I take that drive to hackathons: I still compete, now with software.',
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
        'NestJS',
        'TypeORM',
        'MCP',
        'Socket.io',
        'Tailwind',
        'Vite',
        'GitHub Actions',
        'Jest',
        'Vitest',
      ],
      evidence: 'The two cases on this site. Each one links to its repository.',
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
    'All of that is private client code. I describe it by its technology and its scale, with no links, no snippets and no screenshots. What you can open are the two cases on this site, with their source.',

  aboutBody: [
    'I study Management Information Systems Engineering at Universidad Tecnológica de Panamá, and alongside it I took a Technical Certificate in Web Development at Universidad Católica Santa María La Antigua.',
    'Each project on this site says what it is, what it is for, how it is built and with what, and links to its code.',
  ],
};

export const PROFILE: Record<Locale, Profile> = { es, en };
