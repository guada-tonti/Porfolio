import { allCatalogProjects } from './catalog';
import type { Locale } from './types';
import type { LabProject } from '@/components/hero-lab/types';
const selection = [
 ['product-drop','/images/projects/product-drop/hero.webp','Visual + Interactive'],
 ['poap-design-system','/images/projects/poap-design-system/home-results-cover-v2.webp','Design System'],
 ['poap-moments-redesign','/images/projects/poap-moments-cover-wide-v3.webp','Product Design'],
 ['goal-scream-challenge','/images/projects/grito-de-gol-portada.png','Interactive Experience'],
 ['guitarravisual','/images/projects/guitarravisual-portada-blues.png','AI-Assisted Development'],
];
export function heroLabProjects(locale:Locale): LabProject[] {
 return selection.flatMap(([id,image,category])=>{
  const p=allCatalogProjects.find(p=>p.id===id);
  return p?.slug ? [{id:p.id,slug:p.slug,title:p.localizedTitle?.[locale]??p.title,year:p.year,description:p.description[locale],image,category}] : [];
 });
}
