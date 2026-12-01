// Route-page copy for the guides cascade. Neutral Spanish and British English,
// same register as the guides hub dictionary.
import type { Lang } from '../i18n';

type GuideCopy = {
  breadcrumbs: string;
  pagination: string;
  previous: string;
  next: string;
  pageOf: (page: number, pages: number) => string;
  blockDescription: (label: string, sections: number, total: number, unit: string) => string;
  sectionDescription: (
    label: string,
    total: number,
    unit: string,
    pages: number,
    page: number,
  ) => string;
};

export const glossary: Record<Lang, GuideCopy> = {
  es: {
    breadcrumbs: 'Ruta de navegación',
    pagination: 'Páginas de la sección',
    previous: 'Anterior',
    next: 'Siguiente',
    pageOf: (page, pages) => `Página ${page} de ${pages}`,
    blockDescription: (label, sections, total, unit) =>
      `${total} ${unit} de ${label}, repartidas en ${sections} secciones. Elige una sección y abre su biblioteca de guías.`,
    sectionDescription: (label, total, unit, pages, page) =>
      `${total} ${unit} de ${label} en GymLab, con imagen y acceso directo a cada guía.${
        pages > 1 ? ` Página ${page} de ${pages}.` : ''
      }`,
  },
  en: {
    breadcrumbs: 'Breadcrumb',
    pagination: 'Section pages',
    previous: 'Previous',
    next: 'Next',
    pageOf: (page, pages) => `Page ${page} of ${pages}`,
    blockDescription: (label, sections, total, unit) =>
      `${total} ${unit} on ${label}, across ${sections} sections. Pick a section and open its guide library.`,
    sectionDescription: (label, total, unit, pages, page) =>
      `${total} ${unit} on ${label} at GymLab, each with an image and a direct link.${
        pages > 1 ? ` Page ${page} of ${pages}.` : ''
      }`,
  },
};
