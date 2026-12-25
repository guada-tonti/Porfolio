'use client';

import './lab.css';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { PixelField } from './PixelField';
import { useColorMode } from './colorMode';
import { MomentsCapsulesPreview } from './MomentsCapsulesPreview';
import { KampusPreview } from './KampusPreview';
import { DesignSystemFieldsPreview } from './DesignSystemFieldsPreview';
import { CaseLink, ProjectImage } from './Shared';
import type { LabProps } from './types';

type Direction = -1 | 1;
type Slide = { direction: Direction; reduced: boolean };
const projectSlide = {
  enter: ({ direction, reduced }: Slide) => ({ x: reduced ? 0 : direction === 1 ? '100%' : '-100%' }),
  center: { x: 0 },
  exit: ({ direction, reduced }: Slide) => ({ x: reduced ? 0 : direction === 1 ? '-100%' : '100%' }),
};

export default function ImmersiveShowcase({ locale, projects }: LabProps) {
  const [selection, setSelection] = useState<{ index: number; direction: Direction }>({ index: 0, direction: 1 });
  const [imageReady, setImageReady] = useState(false);
  const gallery = useRef<HTMLDivElement>(null);
  const [canRotate, setCanRotate] = useState(false);
  const [playback, setPlayback] = useState<'auto' | 'play' | 'pause'>('auto');
  const reduced = useReducedMotion();
  const colorMode = useColorMode();
  const rotationEnabled = playback === 'play' || (playback === 'auto' && !reduced);
  const es = locale === 'es';
  const active = selection.index;
  const project = projects[active];
  const slide = { direction: selection.direction, reduced: !!reduced };
  const previousLabel = es ? 'Proyecto anterior' : 'Previous project';
  const nextLabel = es ? 'Proyecto siguiente' : 'Next project';
  const playbackLabel = rotationEnabled
    ? (es ? 'Pausar proyectos destacados' : 'Pause featured projects')
    : (es ? 'Reanudar proyectos destacados' : 'Resume featured projects');

  useEffect(() => {
    const element = gallery.current;
    if (!element) return;
    let inView = false;
    const update = () => setCanRotate(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      update();
    }, { threshold: [0, 0.2] });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  useEffect(() => {
    if (!rotationEnabled || !canRotate || !imageReady || projects.length < 2) return;
    // Each selection, including manual navigation, gets a fresh four-second interval.
    const timer = window.setTimeout(() => setSelection(current => ({
      index: (current.index + 1) % projects.length,
      direction: 1,
    })), 4000);
    return () => window.clearTimeout(timer);
  }, [selection, rotationEnabled, canRotate, imageReady, projects.length]);

  const stepProject = (direction: Direction) => setSelection(current => ({
    index: (current.index + direction + projects.length) % projects.length,
    direction,
  }));
  const selectProject = (index: number) => setSelection(current => ({
    index,
    direction: index === current.index ? current.direction : index > current.index ? 1 : -1,
  }));

  return <section className="lab-root immersive">
    {colorMode === 'dark' && <PixelField />}
    <div className="immersive-intro">
      <div>
        <p className="lab-role">{es ? 'DISEÑANDO PARA EL MUNDO DESDE BUENOS AIRES, ARGENTINA' : 'WORKING WORLDWIDE FROM BUENOS AIRES, ARGENTINA'}</p>
        <h1>
          <span className="immersive-title-line"><span>Senior UX/UI &amp; Visual Designer</span></span>{' '}
          <span className="immersive-title-line"><span><em>AI-fluent</em></span></span>
        </h1>
      </div>
      <div className="immersive-controls-wrap">
        <div className="immersive-hero-actions">
          <Link href={`/${locale}/work`}>{es ? 'Ver porfolio' : 'View work'}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          <Link href={`/${locale}/resume`}>{es ? 'Ver curriculum' : 'View resume'}</Link>
        </div>
      </div>
    </div>
    <div ref={gallery} className={`immersive-gallery ${imageReady ? 'is-image-ready' : ''}`}>
      <div id="immersive-featured-project" className="immersive-screen" data-project-id={project.id}>
      <AnimatePresence initial={false} mode="sync" custom={slide}>
        <motion.div key={project.id} className="immersive-frame" custom={slide} variants={projectSlide}
          initial="enter" animate="center" exit="exit"
          transition={{ duration: reduced ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}>
          {project.id === 'product-drop'
            ? <KampusPreview locale={locale} onReady={() => setImageReady(true)} />
            : project.id === 'poap-moments-redesign'
              ? <MomentsCapsulesPreview locale={locale} onReady={() => setImageReady(true)} />
            : project.id === 'poap-design-system'
              ? <DesignSystemFieldsPreview locale={locale} onReady={() => setImageReady(true)} />
            : <ProjectImage project={project} priority onReady={() => setImageReady(true)} sizes="(max-width: 700px) 100vw, 1200px" />}
          <Link className="immersive-image-link" href={`/${locale}/work/${project.slug}`}
            aria-label={`${es ? 'Ver proyecto' : 'View project'}: ${project.title}`} />
        </motion.div>
      </AnimatePresence>
      <span className="immersive-author">SELECTED PROJECTS</span>
      </div>
    </div>
    <div className="immersive-meta">
      <div className="immersive-project-summary" aria-live={rotationEnabled ? 'off' : 'polite'}>
        <p className="lab-micro">{project.category} / {project.year}</p>
        <div className="immersive-project-title"><h2><Link className="immersive-title-link" href={`/${locale}/work/${project.slug}`}>{project.title}</Link></h2><CaseLink locale={locale} project={project} /></div>
      </div>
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
          <button type="button" onClick={() => setPlayback(rotationEnabled ? 'pause' : 'play')}
            aria-label={playbackLabel} title={playbackLabel} aria-controls="immersive-featured-project" disabled={projects.length < 2}>
            {rotationEnabled ? <Pause size={16} strokeWidth={1.5} aria-hidden="true" /> : <Play size={16} strokeWidth={1.5} aria-hidden="true" />}
          </button>
          <button type="button" onClick={() => stepProject(1)} aria-label={nextLabel} title={nextLabel} aria-controls="immersive-featured-project" disabled={projects.length < 2}>
            <ChevronRight size={19} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
    </div>
    <div className="immersive-index" aria-label={es ? 'Proyectos destacados' : 'Featured projects'}>
      {projects.map((item, index) => <button key={item.id} type="button" onClick={() => selectProject(index)} aria-pressed={index === active}>
        <span>{String(index + 1).padStart(2, '0')}</span>{item.title}
      </button>)}
    </div>
  </section>;
}
