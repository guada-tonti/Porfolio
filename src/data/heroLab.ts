import { allCatalogProjects } from './catalog';
import type { Locale } from './types';
import type { LabProject } from '@/components/hero-lab/types';
const selection = [
 ['product-drop','/images/projects/product-drop/hero.webp','Visual + Interactive'],
 ['poap-moments-redesign','/images/projects/poap-moments-portada.png','Product Design'],
 ['poap-design-system','/images/projects/behance-test/poap-design-system/cover.png','Design System'],
 ['goal-scream-challenge','/images/projects/grito-de-gol-portada.png','Interactive Experience'],
 ['guitarravisual','/images/projects/guitarravisual-portada-blues.png','Product + AI-Assisted Development'],
];
export function heroLabProjects(locale:Locale): LabProject[] {
 return selection.flatMap(([id,image,category])=>{
  const p=allCatalogProjects.find(p=>p.id===id);
  return p?.slug ? [{id:p.id,slug:p.slug,title:p.localizedTitle?.[locale]??p.title,year:p.year,description:p.description[locale],image,category}] : [];
 });
}
