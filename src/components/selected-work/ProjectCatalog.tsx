'use client';

import { Suspense, useLayoutEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Rows2, LayoutGrid } from 'lucide-react';
import type { Locale } from '@/data/types';
import { orderedCatalogProjects, type CatalogProject } from '@/data/catalog';
import { catalogCategories, catalogOrigins, getProjectTagLabel, type CategoryId, type OriginId } from '@/data/tags';
import { matchesProject, countCategory, countOrigin } from '@/data/catalogFilters';
import { CatalogThumb } from './CatalogThumb';
import { ProjectCard } from './ProjectCard';
import { PixelField } from '@/components/hero-lab/PixelField';
import { useColorMode } from '@/components/hero-lab/colorMode';
import './ProjectCatalog.css';

interface ProjectCatalogProps {
  currentLocale: Locale;
}

function WorkProject({ project, locale, first }: { project: CatalogProject; locale: Locale; first: boolean }) {
  const title = project.localizedTitle?.[locale] ?? project.title;
  const content = <>
    <div className="work-project-media" data-home-artwork>
      <CatalogThumb id={project.id} title={title} loading={first ? 'eager' : 'lazy'}
        sizes="(min-width: 1440px) 859px, (min-width: 1024px) calc((100vw - 152px) * 2 / 3), (min-width: 768px) calc(100vw - 96px), calc(100vw - 48px)" />
    </div>
    <div className="work-project-caption">
      <div className="work-project-info">
        <p className="work-project-eyebrow">{project.disciplines.map(id => getProjectTagLabel(id, locale)).join(' + ')}{project.year && <span> / {project.year}</span>}</p>
        <h3 id={`work-project-${project.id}`}>{title}</h3>
        <p className="work-project-description">{project.description[locale]}</p>
      </div>
      {project.slug && <ArrowUpRight className="work-project-arrow" size={24} strokeWidth={1.4} aria-hidden="true" />}
    </div>
  </>;
  return <article>
    {project.slug
      ? <Link href={`/${locale}/work/${project.slug}`} className="work-project-link" aria-labelledby={`work-project-${project.id}`}>{content}</Link>
      : <div className="work-project-link">{content}</div>}
  </article>;
}

function ProjectCatalogContent({ currentLocale }: ProjectCatalogProps) {
  const searchParams = useSearchParams();
  const colorMode = useColorMode();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [cardStyle, setCardStyle] = useState<'plain' | 'panel' | 'grid'>('panel');
  const entrance = useRef<HTMLDivElement>(null);
  const finishEntrance = () => {
    if (entrance.current) entrance.current.dataset.entering = 'false';
  };
  useLayoutEffect(() => {
    const element = entrance.current;
    if (!element) return;
    // Cached pages retain state; replay when their effects reconnect on return.
    element.dataset.entering = 'false';
    void element.offsetWidth;
    element.dataset.entering = 'true';
    const timeout = window.setTimeout(() => { element.dataset.entering = 'false'; }, 1700);
    return () => {
      window.clearTimeout(timeout);
      element.dataset.entering = 'false';
    };
  }, []);
  const es = currentLocale === 'es';
  const selectedCategory = catalogCategories.find(tag => tag.id === (searchParams.get('categories') ?? '').split(',')[0])?.id;
  const selectedOrigin: OriginId | 'all' = catalogOrigins.find(tag => tag.id === searchParams.get('origin'))?.id ?? 'all';
  const query = searchParams.get('q') ?? '';
  const filters = { categories: selectedCategory ? [selectedCategory] : [], origin: selectedOrigin, query };
  const projects = orderedCatalogProjects.filter(project => matchesProject(project, filters));
  const activeCount = Number(!!selectedCategory) + Number(selectedOrigin !== 'all') + Number(!!query);

  const updateFilters = (updates: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => value ? params.set(key, value) : params.delete(key));
    const nextQuery = params.toString();
    window.history.replaceState(null, '', `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}`);
    // A new selection starts at the first result, even when filtering halfway down the list.
    if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const selectCategory = (id?: CategoryId) => updateFilters({ categories: id === selectedCategory ? '' : id ?? '' });
  const clearFilters = () => updateFilters({ categories: '', origin: '', q: '' });

  return <section className="work-catalog-surface" aria-labelledby="work-catalog-title">
    {colorMode === 'dark' && <PixelField viewport />}
    <div ref={entrance} className="work-catalog" data-entering="true" data-card-background={cardStyle === 'panel'} data-card-style={cardStyle} onPointerDownCapture={finishEntrance} onFocusCapture={finishEntrance}>
      <aside className="work-catalog-sidebar">
        <p className="work-catalog-eyebrow">{es ? 'Trabajos y proyectos' : 'Work & projects'}</p>
        <h1 id="work-catalog-title"><span className="immersive-title-line"><span>{es ? 'Trabajos y' : 'Work &'}</span></span>{' '}<span className="immersive-title-line"><span><em>{es ? 'proyectos' : 'projects'}</em></span></span></h1>
        <button type="button" className="work-filter-toggle" aria-expanded={filtersOpen} aria-controls="work-filter-panel" onClick={() => setFiltersOpen(!filtersOpen)}>
          <span>{es ? 'Filtrar proyectos' : 'Filter projects'}{activeCount > 0 && <span className="work-filter-active-count">{activeCount}</span>}</span>
          <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
        </button>
        <div id="work-filter-panel" className="work-filter-panel" data-open={filtersOpen}>
          <fieldset className="work-filter-group">
            <legend>{es ? 'Categorías' : 'Categories'}</legend>
            <div className="work-filter-tags">
              <button type="button" aria-pressed={!selectedCategory} onClick={() => selectCategory()}>
                {es ? 'Todas' : 'All'}<span>{countCategory(orderedCatalogProjects, filters)}</span>
              </button>
              {catalogCategories.map(tag => <button key={tag.id} type="button" aria-pressed={selectedCategory === tag.id} onClick={() => selectCategory(tag.id)}>
                {tag.label[currentLocale]}<span>{countCategory(orderedCatalogProjects, filters, tag.id)}</span>
              </button>)}
            </div>
          </fieldset>
          <fieldset className="work-filter-group">
            <legend>{es ? 'Origen' : 'Project origin'}</legend>
            <div className="work-filter-tags">
              <button type="button" aria-pressed={selectedOrigin === 'all'} onClick={() => updateFilters({ origin: '' })}>
                {es ? 'Todos' : 'All'}<span>{countOrigin(orderedCatalogProjects, filters, 'all')}</span>
              </button>
              {catalogOrigins.map(tag => <button key={tag.id} type="button" aria-pressed={selectedOrigin === tag.id} onClick={() => updateFilters({ origin: selectedOrigin === tag.id ? '' : tag.id })}>
                {tag.label[currentLocale]}<span>{countOrigin(orderedCatalogProjects, filters, tag.id)}</span>
              </button>)}
            </div>
          </fieldset>
          <div className="work-card-style-switch" role="group" aria-label={es ? 'Estilo de las tarjetas' : 'Card style'}>
            {([
              ['plain', es ? 'Sin fondo' : 'Plain'],
              ['panel', es ? 'Con fondo' : 'With background'],
              ['grid', es ? 'Grilla V1' : 'V1 grid'],
            ] as const).map(([value, label]) => <button key={value} type="button" aria-pressed={cardStyle === value} onClick={() => setCardStyle(value)}>{label}</button>)}
          </div>
        </div>
        {activeCount > 0 && <button type="button" className="work-filter-reset" onClick={clearFilters}>{es ? 'Restablecer filtros' : 'Reset filters'} <span aria-hidden="true">↗</span></button>}
      </aside>
      <div id="work-results" className="work-catalog-results" aria-labelledby="work-results-title">
        <h2 id="work-results-title" className="sr-only">{es ? 'Proyectos' : 'Projects'}</h2>
        <div className="work-results-toolbar">
          <p className="work-results-count" role="status" aria-live="polite" aria-atomic="true">{String(projects.length).padStart(2, '0')} {es ? (projects.length === 1 ? 'proyecto' : 'proyectos') : (projects.length === 1 ? 'project' : 'projects')}</p>
          <div className="work-view-icons" role="group" aria-label={es ? 'Vista de proyectos' : 'Project view'}>
            <button type="button" aria-label={es ? 'Sin fondo' : 'Plain'} title={es ? 'Sin fondo' : 'Plain'} aria-pressed={cardStyle === 'plain'} onClick={() => setCardStyle('plain')}><Rows2 size={15} strokeWidth={1.5} aria-hidden="true" /></button>
            <button type="button" aria-label={es ? 'Grilla V1' : 'V1 grid'} title={es ? 'Grilla V1' : 'V1 grid'} aria-pressed={cardStyle === 'grid'} onClick={() => setCardStyle('grid')}><LayoutGrid size={15} strokeWidth={1.5} aria-hidden="true" /></button>
          </div>
        </div>
        {projects.length > 0
          ? <ol className="work-project-list">{projects.map((project, index) => <li key={project.id}>{cardStyle === 'grid'
            ? project.slug
              ? <Link className="work-classic-card" href={`/${currentLocale}/work/${project.slug}`}><ProjectCard project={project} currentLocale={currentLocale} /></Link>
              : <div className="work-classic-card"><ProjectCard project={project} currentLocale={currentLocale} /></div>
            : <WorkProject project={project} locale={currentLocale} first={index === 0} />}</li>)}</ol>
          : <div className="work-catalog-empty"><p>{es ? 'No hay proyectos con esta combinación de filtros.' : 'No projects match this combination of filters.'}</p><button type="button" onClick={clearFilters}>{es ? 'Ver todos los proyectos' : 'View all projects'} <ArrowUpRight size={16} aria-hidden="true" /></button></div>}
      </div>
    </div>
  </section>;
}

export function ProjectCatalog(props: ProjectCatalogProps) {
  return <Suspense fallback={<div className="work-catalog-loading" />}><ProjectCatalogContent key={props.currentLocale} {...props} /></Suspense>;
}
