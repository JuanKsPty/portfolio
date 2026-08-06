import type { Locale } from './config';

/** Las cadenas de interfaz. El objeto `es` define la forma; `en` está
 *  tipado contra él, así que olvidar una clave en inglés es un error de
 *  compilación y no una cadena vacía en producción.
 *
 *  REGLA EDITORIAL, no negociable: ninguna etiqueta de este sitio puede
 *  exigir que conozcas el mundo visual para entenderla. El mundo vive en
 *  el dibujo; las palabras se quedan planas. La versión anterior rotulaba
 *  los casos como «Renglones evaluados» y las brechas como «Declarado por
 *  el propio autor» —vocabulario de una metáfora que el lector nunca
 *  recibió— y era ilegible. Si una etiqueta necesita una nota al pie, la
 *  etiqueta está mal. */
const es = {
  'meta.title': 'Juan Castillo — Desarrollador fullstack',
  'meta.description':
    'Desarrollador fullstack en Ciudad de Panamá. Tres sistemas con el código abierto, las decisiones que los sostienen y las brechas que declaro yo antes de que las encuentres tú.',

  // Texto alternativo de la tarjeta social: describe lo que la imagen
  // dice, no que es una imagen.
  'og.alt':
    'Juan Castillo, desarrollador fullstack en Ciudad de Panamá. Tres sistemas con el código abierto: un banco con ledger de doble entrada, un sistema para llevar un restaurante y un predictor del Mundial 2026.',

  'nav.skip': 'Saltar al contenido',
  'nav.home': 'Inicio',
  'nav.work': 'Proyectos',
  'nav.about': 'Sobre mí',
  'nav.sections': 'Secciones',

  'lang.field': 'Idioma',
  'lang.switchTo': 'Ver esta página en',

  'cv.download': 'Descargar CV',

  // ── Secciones ────────────────────────────────────────────────────
  'section.systems': 'Tres sistemas que construí',
  'section.byDay': 'De día',
  'section.beforeThis': 'Antes de esto',
  'section.stack': 'Con qué trabajo, y cuánto',
  'section.experience': 'Dónde he trabajado',
  'section.education': 'Estudios',
  'section.credentials': 'Credenciales',
  'section.otherWork': 'Otros proyectos',
  'section.contact': 'Hablemos',

  'work.intro':
    'Los tres están explicados por lo que decidí y por lo que costó cada decisión, no por su lista de tecnologías. Cada uno nombra la alternativa que descarté, y declara lo que todavía no está construido.',
  'work.otherIntro':
    'Código mío que existe pero que no da para un caso. Lo pongo aquí para que nadie lo confunda con los tres de arriba.',
  'work.gapsOne': 'brecha declarada',
  'work.gapsMany': 'brechas declaradas',

  // ── Estados ──────────────────────────────────────────────────────
  'state.live': 'Verificable en vivo',
  'state.restricted': 'Desplegado · cerrado por sesión',

  // ── Campos de un caso ────────────────────────────────────────────
  'field.role.own': 'Mi rol',
  'field.period': 'Cuándo',
  'field.state': 'Estado',

  // ── Cuadro de rótulo ─────────────────────────────────────────────
  // El bloque es del mundo del plano; las palabras que lleva dentro no.
  // Cada campo dice algo que a un lector le sirve por sí solo.
  'plate.work': 'Trabajo',
  'plate.since': 'Desde',
  'plate.languages': 'Lenguajes',
  'plate.publicCode': 'Código público',
  'plate.publicCodeValue': '4 repos que puedes abrir',
  'plate.location': 'Dónde estoy',
  'plate.updated': 'Actualizado',
  'plate.whatIDo': 'Qué hago',

  // ── Secciones de un caso ─────────────────────────────────────────
  'case.problem': 'El problema',
  'case.facts': 'Los hechos',
  'case.decisions': 'Las decisiones',
  'case.howToCheck': 'Cómo lo compruebas',
  'case.limits': 'Lo que todavía no está',
  'case.takeaway': 'Qué me llevo',
  'case.sheet': 'Ficha técnica',

  'decision.situation': 'Situación',
  'decision.broke': 'Lo que rompía',
  'decision.choice': 'La decisión',
  'decision.rejected': 'Lo que descarté',
  'decision.consequence': 'La consecuencia',
  'decision.cost': 'Lo que costó',

  // ── Enlaces ──────────────────────────────────────────────────────
  'link.repo': 'Ver el código',
  'link.demo': 'Abrir la demo',
  // Un despliegue cerrado por sesión no es una demo. El botón tiene que
  // decirlo antes del clic, no dejárselo al sello que va al lado.
  'link.demoLocked': 'Ver el despliegue (pide login)',
  'link.readCase': 'Leer el caso completo',
  'link.allWork': 'Ver los tres casos',
  'link.back': 'Volver a proyectos',
  'link.moreExperience': 'La experiencia completa',
  'link.whyRobotics': 'Por qué lo cuento',
  'link.aboutMe': 'Más sobre mí',

  // ── Contacto ─────────────────────────────────────────────────────
  'contact.email': 'Correo',
  'contact.phone': 'Teléfono',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
  'contact.pitch': '¿Tienes un sistema que no se puede caer?',
} as const;

type UIStrings = Record<keyof typeof es, string>;

const en: UIStrings = {
  'meta.title': 'Juan Castillo — Fullstack developer',
  'meta.description':
    'Fullstack developer in Panama City. Three systems with the source open, the decisions holding them up, and the gaps I declare myself before you find them.',

  'og.alt':
    'Juan Castillo, fullstack developer in Panama City. Three systems with the source open: a bank with a double-entry ledger, a system for running a restaurant, and a World Cup 2026 predictor.',

  'nav.skip': 'Skip to content',
  'nav.home': 'Home',
  'nav.work': 'Work',
  'nav.about': 'About',
  'nav.sections': 'Sections',

  'lang.field': 'Language',
  'lang.switchTo': 'View this page in',

  'cv.download': 'Download CV',

  'section.systems': 'Three systems I built',
  'section.byDay': 'By day',
  'section.beforeThis': 'Before this',
  'section.stack': 'What I work with, and how much',
  'section.experience': 'Where I have worked',
  'section.education': 'Education',
  'section.credentials': 'Credentials',
  'section.otherWork': 'Other projects',
  'section.contact': "Let's talk",

  'work.intro':
    'All three are explained by what I decided and what each decision cost, not by a list of technologies. Each one names the alternative I rejected, and declares what is not built yet.',
  'work.otherIntro':
    'Code of mine that exists but is not substantial enough for a case study. It is here so nobody mistakes it for the three above.',
  'work.gapsOne': 'declared gap',
  'work.gapsMany': 'declared gaps',

  'state.live': 'Verifiable live',
  'state.restricted': 'Deployed · closed behind login',

  'field.role.own': 'My role',
  'field.period': 'When',
  'field.state': 'Status',

  'plate.work': 'Work',
  'plate.since': 'Since',
  'plate.languages': 'Languages',
  'plate.publicCode': 'Public code',
  'plate.publicCodeValue': '4 repos you can open',
  'plate.location': 'Where I am',
  'plate.updated': 'Updated',
  'plate.whatIDo': 'What I do',

  'case.problem': 'The problem',
  'case.facts': 'The facts',
  'case.decisions': 'The decisions',
  'case.howToCheck': 'How you check it',
  'case.limits': "What isn't there yet",
  'case.takeaway': 'What I took from it',
  'case.sheet': 'Technical sheet',

  'decision.situation': 'Situation',
  'decision.broke': 'What was breaking',
  'decision.choice': 'The decision',
  'decision.rejected': 'What I rejected',
  'decision.consequence': 'The consequence',
  'decision.cost': 'What it cost',

  'link.repo': 'See the code',
  'link.demo': 'Open the demo',
  'link.demoLocked': 'See the deployment (login required)',
  'link.readCase': 'Read the full case',
  'link.allWork': 'See all three cases',
  'link.back': 'Back to all work',
  'link.moreExperience': 'The full experience',
  'link.whyRobotics': 'Why I mention it',
  'link.aboutMe': 'More about me',

  'contact.email': 'Email',
  'contact.phone': 'Phone',
  'contact.linkedin': 'LinkedIn',
  'contact.github': 'GitHub',
  'contact.pitch': "Got a system that can't go down?",
};

const STRINGS: Record<Locale, UIStrings> = { es, en };

export type UIKey = keyof typeof es;

/** t('cv.download') tipado: una clave inexistente no compila. */
export function useT(locale: Locale) {
  return (key: UIKey): string => STRINGS[locale][key];
}
