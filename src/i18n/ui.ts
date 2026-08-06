import type { Locale } from './config';

/** Las cadenas de interfaz. El objeto `es` define la forma; `en` está
 *  tipado contra él, así que olvidar una clave en inglés es un error de
 *  compilación y no una cadena vacía en producción. */
const es = {
  'meta.title': 'Juan Castillo — Desarrollador fullstack',
  'meta.description':
    'Desarrollador fullstack en Ciudad de Panamá. Tres casos de estudio con las decisiones, las alternativas descartadas y lo que no está construido.',

  // Texto alternativo de la tarjeta social. Describe lo que la imagen
  // dice, no que es una imagen: quien la lee con lector de pantalla
  // recibe el mismo encabezado de hoja que quien la ve.
  'og.alt':
    'Hoja de puntuación: Juan Castillo, desarrollador fullstack en Ciudad de Panamá, con las cifras de los tres renglones evaluados y el recuento de deducciones declaradas.',

  'nav.skip': 'Saltar al contenido',
  'nav.home': 'Inicio',
  'nav.work': 'Proyectos',
  'nav.about': 'Sobre mí',

  // El formulario es bilingüe en su propio mundo: las hojas de una
  // federación internacional llevan las dos lenguas impresas.
  'lang.field': 'Idioma / Language',
  'lang.switchTo': 'Ver esta página en',

  'cv.download': 'Descargar CV',
  'cv.attached': 'Anexo',

  'field.name': 'Nombre',
  'field.role': 'Puesto evaluado',
  'field.place': 'Sede',
  'field.contact': 'Contacto',
  'field.description': 'Descripción de la tarea',
  'field.item': 'Renglón',
  'field.evidence': 'Evidencia',
  'field.state': 'Estado',
  'field.figure': 'Cifra',
  'field.period': 'Periodo',
  'field.role.own': 'Rol',

  'state.achieved': 'Logrado',
  'state.partial': 'Parcial',
  'state.notAchieved': 'No logrado',
  'state.live': 'Verificable en vivo',

  'score.total': 'Total de la columna',
  'score.itemsWord': 'renglones',
  'score.notAchievedWord': 'declarados sin lograr',
  'section.items': 'Renglones evaluados',
  'section.deductions': 'Declarado por el propio autor',
  'section.stack': 'Herramienta y nivel de uso',
  'section.experience': 'Experiencia',
  'section.robotics': 'Antecedente',
  'section.contact': 'Firma',
  'section.otherWork': 'Otros trabajos',

  'case.problem': 'El problema',
  'case.facts': 'Hechos',
  'case.decisions': 'Decisiones',
  'case.howToCheck': 'Cómo se comprueba',
  'case.limits': 'Lo que no está, y por qué',
  'case.takeaway': 'Qué me llevo',
  'case.sheet': 'Ficha técnica',

  'decision.situation': 'Situación',
  'decision.broke': 'Lo que rompía',
  'decision.choice': 'La decisión',
  'decision.rejected': 'Lo que descarté',
  'decision.consequence': 'La consecuencia',
  'decision.cost': 'Lo que costó',

  'link.repo': 'Código',
  'link.demo': 'Demo en vivo',
  'link.readCase': 'Leer el caso',
  'link.allWork': 'Ver los tres casos',
  'link.back': 'Volver',

  'stack.daily': 'A diario, en producción',
  'stack.occasional': 'En producción, con menos frecuencia',
  'stack.own': 'En proyectos propios, con código que se puede leer',
  'stack.trained': 'Formación certificada, sin uso en producción',

  'footer.note': 'Sitio hecho en Astro. El código de este sitio y de los tres casos está público.',
  'footer.updated': 'Actualizado',
} as const;

type UIStrings = Record<keyof typeof es, string>;

const en: UIStrings = {
  'meta.title': 'Juan Castillo — Fullstack developer',
  'meta.description':
    'Fullstack developer in Panama City. Three case studies with the decisions, the alternatives rejected, and what is not built.',

  'nav.skip': 'Skip to content',
  'og.alt':
    'Scoresheet: Juan Castillo, fullstack developer in Panama City, with the figures for the three items assessed and the count of declared deductions.',

  'nav.home': 'Home',
  'nav.work': 'Work',
  'nav.about': 'About',

  'lang.field': 'Idioma / Language',
  'lang.switchTo': 'View this page in',

  'cv.download': 'Download CV',
  'cv.attached': 'Attached',

  'field.name': 'Name',
  'field.role': 'Role assessed',
  'field.place': 'Venue',
  'field.contact': 'Contact',
  'field.description': 'Task description',
  'field.item': 'Item',
  'field.evidence': 'Evidence',
  'field.state': 'State',
  'field.figure': 'Figure',
  'field.period': 'Period',
  'field.role.own': 'Role',

  'state.achieved': 'Achieved',
  'state.partial': 'Partial',
  'state.notAchieved': 'Not achieved',
  'state.live': 'Verifiable live',

  'score.total': 'Column total',
  'score.itemsWord': 'items',
  'score.notAchievedWord': 'declared not achieved',
  'section.items': 'Items assessed',
  'section.deductions': 'Declared by the author',
  'section.stack': 'Tool and level of use',
  'section.experience': 'Experience',
  'section.robotics': 'Background',
  'section.contact': 'Signature',
  'section.otherWork': 'Other work',

  'case.problem': 'The problem',
  'case.facts': 'Facts',
  'case.decisions': 'Decisions',
  'case.howToCheck': 'How you would check',
  'case.limits': "What isn't there, and why",
  'case.takeaway': 'What I took from it',
  'case.sheet': 'Technical sheet',

  'decision.situation': 'Situation',
  'decision.broke': 'What was breaking',
  'decision.choice': 'The decision',
  'decision.rejected': 'What I rejected',
  'decision.consequence': 'The consequence',
  'decision.cost': 'What it cost',

  'link.repo': 'Code',
  'link.demo': 'Live demo',
  'link.readCase': 'Read the case',
  'link.allWork': 'See all three cases',
  'link.back': 'Back',

  'stack.daily': 'Daily, in production',
  'stack.occasional': 'In production, less often',
  'stack.own': 'In my own projects, with code you can read',
  'stack.trained': 'Certified training, not used in production',

  'footer.note':
    'Built with Astro. The source of this site and of all three cases is public.',
  'footer.updated': 'Updated',
};

const STRINGS: Record<Locale, UIStrings> = { es, en };

export type UIKey = keyof typeof es;

/** t('cv.download') tipado: una clave inexistente no compila. */
export function useT(locale: Locale) {
  return (key: UIKey): string => STRINGS[locale][key];
}
