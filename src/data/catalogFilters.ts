import type { CatalogProject } from './catalog';
import { tagById, type CategoryId } from './tags';

export interface CatalogFilters {
  category?: CategoryId;
  query: string;
}
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export function matchesProject(project: CatalogProject, filters: CatalogFilters) {
  const ids = [...project.disciplines, ...project.types, project.origin];
  const searchable = [project.title, ...Object.values(project.localizedTitle ?? {}), ...Object.values(project.description), ...project.legacyMetadata.tags,
    ...ids.flatMap(id => Object.values(tagById[id].label))].join(' ');
  return (!filters.category || ids.includes(filters.category))
    && normalize(searchable).includes(normalize(filters.query));
}
// Each option shows its own result count, independent of the active category.
export function countCategory(projects: CatalogProject[], filters: CatalogFilters, id?: CategoryId) {
  return projects.filter(project => matchesProject(project, { ...filters, category: id })).length;
}
