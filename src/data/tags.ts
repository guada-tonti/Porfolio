// Centralized tag configuration for the 3-dimension tagging & filtering system.
// Dimensions: 'discipline' | 'type' | 'origin'

export interface TagConfig {
  id: string;
  dimension: 'discipline' | 'type' | 'origin';
  label: {
    en: string;
    es: string;
  };
  background: string;
  color: string;
  order: number;
}

export const catalogTags = [
  // A. Disciplines
  { id: 'product-design', dimension: 'discipline', label: { en: 'Product Design', es: 'Product Design' }, background: '#E9DDFF', color: '#20202B', order: 0 },
  { id: 'branding', dimension: 'discipline', label: { en: 'Branding', es: 'Branding' }, background: '#FBD9E8', color: '#20202B', order: 1 },
  { id: 'graphic-design', dimension: 'discipline', label: { en: 'Graphic Design', es: 'Diseño Gráfico' }, background: '#FFDCC5', color: '#20202B', order: 2 },
  { id: 'web-design', dimension: 'discipline', label: { en: 'Web Design', es: 'Web Design' }, background: '#FBD9E8', color: '#20202B', order: 2 },
  { id: 'illustration', dimension: 'discipline', label: { en: 'Illustration', es: 'Ilustración' }, background: '#FFF0B8', color: '#20202B', order: 3 },
  { id: 'creative-coding', dimension: 'discipline', label: { en: 'AI-Assisted Development', es: 'AI-Assisted Development' }, background: '#D5F5E8', color: '#20202B', order: 4 },
  { id: 'ai-creative', dimension: 'discipline', label: { en: 'Generative AI', es: 'Generative AI' }, background: '#E5DDFF', color: '#20202B', order: 5 },

  // Secondary/extended disciplines from existing portfolio cases (retained for backward compatibility)
  { id: 'design-system', dimension: 'discipline', label: { en: 'Design System', es: 'Design System' }, background: '#E9DDFF', color: '#20202B', order: 6 },
  { id: 'motion', dimension: 'discipline', label: { en: 'Motion', es: 'Motion' }, background: '#D5F5E8', color: '#20202B', order: 7 },
  { id: 'data-visualization', dimension: 'discipline', label: { en: 'Data Visualization', es: 'Visualización de Datos' }, background: '#D8EBFF', color: '#20202B', order: 8 },
  { id: 'furniture-objects', dimension: 'discipline', label: { en: 'Furniture & Objects', es: 'Muebles y Objetos' }, background: '#E7E9EE', color: '#20202B', order: 9 },

  // B. Project types
  { id: 'web-app', dimension: 'type', label: { en: 'Web App', es: 'Aplicación Web' }, background: '#D8EBFF', color: '#20202B', order: 10 },
  { id: 'mobile-app', dimension: 'type', label: { en: 'Mobile App', es: 'Aplicación móvil' }, background: '#D8EBFF', color: '#20202B', order: 11 },
  { id: 'website', dimension: 'type', label: { en: 'Website', es: 'Sitio Web' }, background: '#D8EBFF', color: '#20202B', order: 11 },
  { id: 'game', dimension: 'type', label: { en: 'Games', es: 'Juegos' }, background: '#D8F5F0', color: '#20202B', order: 12 },
  { id: 'interactive-experience', dimension: 'type', label: { en: 'Interactive and Immersive Experiences', es: 'Experiencias interactivas e inmersivas' }, background: '#D8F5F0', color: '#20202B', order: 13 },
  { id: 'tool', dimension: 'type', label: { en: 'Tool', es: 'Herramienta' }, background: '#DDF4FA', color: '#20202B', order: 14 },
  { id: 'physical', dimension: 'type', label: { en: 'Physical', es: 'Físico' }, background: '#E7E9EE', color: '#20202B', order: 15 },
  // Secondary type from existing projects
  { id: 'irl-experience', dimension: 'type', label: { en: 'IRL Experience', es: 'Experiencia IRL' }, background: '#D8F5F0', color: '#20202B', order: 16 },

  // C. Project origin
  { id: 'work', dimension: 'origin', label: { en: 'Work', es: 'Trabajo' }, background: '#ECECF0', color: '#20202B', order: 20 },
  { id: 'side-project', dimension: 'origin', label: { en: 'Side Project', es: 'Proyecto Personal' }, background: '#ECECF0', color: '#20202B', order: 21 },
  { id: 'experimental', dimension: 'origin', label: { en: 'Experimental', es: 'Experimental' }, background: '#ECECF0', color: '#20202B', order: 22 },
] as const satisfies readonly TagConfig[];

export type CatalogTag = typeof catalogTags[number];
export type DisciplineId = Extract<CatalogTag, { dimension: 'discipline' }>['id'];
export type ProjectTypeId = Extract<CatalogTag, { dimension: 'type' }>['id'];
export type OriginId = Extract<CatalogTag, { dimension: 'origin' }>['id'];
export type CategoryId = DisciplineId | ProjectTypeId | OriginId;

// One exclusive filter list: disciplines, project types and origins.
// Note: Per user request to unify Product Design and Web Design, we show Product Design and exclude web-design from main filter pills.
const primaryCategoryFilterIds: CategoryId[] = [
  'product-design',
  'creative-coding',
  'branding',
  'graphic-design',
  'illustration',
  'ai-creative',
  'interactive-experience',
  'game',
  'website',
  'web-app',
  'mobile-app',
  'work',
  'side-project',
  'experimental',
];

export const catalogCategories = primaryCategoryFilterIds
  .map(id => catalogTags.find(tag => tag.id === id)!)
  .filter(Boolean);

export const catalogOrigins = catalogTags.filter(tag => tag.dimension === 'origin');

export const tagById = Object.fromEntries(catalogTags.map(tag => [tag.id, tag])) as Record<string, CatalogTag>;

// Labels customization (e.g. card badge vs filter label if needed)
const projectTagLabels: Partial<Record<string, { en: string; es: string }>> = {
  'interactive-experience': { en: 'Interactive Experience', es: 'Experiencia Interactiva' },
  'game': { en: 'Game', es: 'Juego' },
  'side-project': { en: 'Side Project', es: 'Proyecto Personal' },
  'furniture-objects': { en: 'Furniture / Object', es: 'Mueble / Objeto' },
};

export function getProjectTagLabel(id: string, locale: 'en' | 'es'): string {
  const custom = projectTagLabels[id];
  if (custom) return custom[locale];
  const tag = tagById[id];
  if (tag) return tag.label[locale];
  return id;
}

export function getProjectTag(id: string): CatalogTag | undefined {
  return tagById[id];
}
