'use client';

import './lab.css';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PixelField } from './PixelField';
import { KampusPreview } from './KampusPreview';
import { CaseLink, ProjectImage, Role, Signature } from './Shared';
import type { LabProps, LabProject } from './types';

type Direction = -1 | 1;
type Slide = { direction: Direction; reduced: boolean };
const projectSlide = {
  enter: ({ direction, reduced }: Slide) => ({ x: reduced ? 0 : direction === 1 ? '100%' : '-100%' }),
  center: { x: 0 },
  exit: ({ direction, reduced }: Slide) => ({ x: reduced ? 0 : direction === 1 ? '-100%' : '100%' }),
};

function NeighborPreview({ project, side, reduced }: { project: LabProject; side: 'previous' | 'next'; reduced: boolean }) {
  const preview = project.id === 'product-drop' ? { ...project, image: '/images/projects/product-drop/tunnel-preview-poster.webp' } : project;
  return <div className={`immersive-neighbor immersive-neighbor-${side}`} aria-hidden="true">
    <AnimatePresence initial={false}>
      <motion.div key={project.id} className="immersive-neighbor-frame" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.3 }}>
        <ProjectImage project={preview} sizes="(max-width: 700px) 70vw, 640px" />
      </motion.div>
    </AnimatePresence>
  </div>;
}

export default function ImmersiveShowcase({ locale, projects }: LabProps) {
  const [selection, setSelection] = useState<{ index: number; direction: Direction }>({ index: 0, direction: 1 });
  const [imageReady, setImageReady] = useState(false);
  const reduced = useReducedMotion();
  const es = locale === 'es';
  const active = selection.index;
  const project = projects[active];
  const previous = projects[(active - 1 + projects.length) % projects.length];
  const next = projects[(active + 1) % projects.length];
  const slide = { direction: selection.direction, reduced: !!reduced };
  const previousLabel = es ? 'Proyecto anterior' : 'Previous project';
  const nextLabel = es ? 'Proyecto siguiente' : 'Next project';

  const stepProject = (direction: Direction) => setSelection(current => ({
    index: (current.index + direction + projects.length) % projects.length,
    direction,
  }));
  const selectProject = (index: number) => setSelection(current => index === current.index ? current : ({
    index,
    direction: index > current.index ? 1 : -1,
  }));

  return <section className="lab-root immersive">
    <PixelField />
    <div className="immersive-intro">
      <div>
        <Role locale={locale} />
        <h1>
          <span className="immersive-title-line"><span>{es ? 'Contratame, no te vas a arrepentir' : 'hire me, I am a good designer'}</span></span>{' '}
          <span className="immersive-title-line"><span><em>{es ? 'De Buenos Aires para el mundo' : 'from Buenos Aires to the world'}</em></span></span>
        </h1>
      </div>
      <div className="immersive-controls-wrap">
        <div className="immersive-project-controls" role="group" aria-label={es ? 'Navegar proyectos destacados' : 'Browse featured projects'}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey) return;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              stepProject(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}>
          <button type="button" onClick={() => stepProject(-1)} aria-label={previousLabel} title={previousLabel} aria-controls="immersive-featured-project" disabled={projects.length < 2}>
            <ChevronLeft size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => stepProject(1)} aria-label={nextLabel} title={nextLabel} aria-controls="immersive-featured-project" disabled={projects.length < 2}>
            <ChevronRight size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
    <div className={`immersive-gallery ${imageReady ? 'is-image-ready' : ''}`}>
      <NeighborPreview project={previous} side="previous" reduced={!!reduced} />
      <div id="immersive-featured-project" className="immersive-screen">
      <AnimatePresence initial={false} mode="sync" custom={slide}>
        <motion.div key={project.id} className="immersive-frame" custom={slide} variants={projectSlide}
          initial="enter" animate="center" exit="exit"
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
          {project.id === 'product-drop'
            ? <KampusPreview locale={locale} onReady={() => setImageReady(true)} />
            : <ProjectImage project={project} priority onReady={() => setImageReady(true)} sizes="(max-width: 700px) 100vw, 1200px" />}
        </motion.div>
      </AnimatePresence>
      <span className="immersive-count">{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span>
      <span className="immersive-author">SELECTED PROJECTS</span>
      </div>
      <NeighborPreview project={next} side="next" reduced={!!reduced} />
    </div>
    <div className="immersive-meta">
      <div aria-live="polite"><p className="lab-micro">{project.category} / {project.year}</p><h2>{project.title}</h2></div>
      <CaseLink locale={locale} project={project} />
    </div>
    <div className="immersive-index" aria-label={es ? 'Proyectos destacados' : 'Featured projects'}>
      {projects.map((item, index) => <button key={item.id} type="button" onClick={() => selectProject(index)} aria-pressed={index === active}>
        <span>{String(index + 1).padStart(2, '0')}</span>{item.title}<span aria-hidden="true">↗</span>
      </button>)}
    </div>
    <Signature locale={locale} />
  </section>;
}
