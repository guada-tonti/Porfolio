'use client';

import Image from 'next/image';
import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import type { Locale } from '@/data/types';
import { DesignSystemFieldsPreview } from './DesignSystemFieldsPreview';
import './DesignSystemAnimatedPreview.css';

const cover = '/images/projects/poap-design-system/home-results-cover-v2.webp';
// Visible paper regions in the supplied 2800 × 699 composition. Inner sheets
// arrive first, covering the parts of the next sheets that are already occluded.
const sheets = [
  { name: 'buttons', x: 1064, y: 104, width: 674, delay: 100 },
  { name: 'fields', x: 634, y: 200, width: 430, delay: 260 },
  { name: 'spacing', x: 1738, y: 200, width: 438, delay: 420 },
  { name: 'color', x: 300, y: 260, width: 334, delay: 580 },
  { name: 'typography', x: 2176, y: 260, width: 326, delay: 740 },
];

export function DesignSystemAnimatedPreview({ locale, onReady }: { locale: Locale; onReady?: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, '');
  const [running, setRunning] = useState(false);
  const [coverReady, setCoverReady] = useState(false);
  const [settled, setSettled] = useState(false);
  const fieldsLoaded = useRef(0);
  const [fieldsReady, setFieldsReady] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const update = () => setRunning(visible && !document.hidden && !reduced.matches);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      update();
    }, { threshold: [0, .2] });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return <div ref={host} className="design-system-animated-preview" data-running={running && coverReady} data-fields={settled && fieldsReady}
    role="img" aria-label={locale === 'es' ? 'POAP Design System: las hojas de documentación aparecen desde abajo y dan paso a ejemplos animados de campos en Figma.' : 'POAP Design System: documentation sheets rise into place, then transition to animated Figma field examples.'}>
    <div className="design-system-preview-content">
      <div className="design-system-cover">
        <svg className="design-system-cover-svg" viewBox="0 0 2800 699" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <image id={`${id}-source`} href={cover} width="2800" height="699" />
            <linearGradient id={`${id}-background`} x1="0" y1="0" x2="0" y2="1">
              <stop stopColor="#fff" /><stop offset="1" stopColor="#f8f8ff" />
            </linearGradient>
            <radialGradient id={`${id}-blue`} cx="0" cy="1" r="1">
              <stop stopColor="#e0f2fa" /><stop offset="1" stopColor="#e0f2fa" stopOpacity="0" />
            </radialGradient>
            <radialGradient id={`${id}-violet`} cx="1" cy="1" r="1">
              <stop stopColor="#e4deff" /><stop offset="1" stopColor="#e4deff" stopOpacity="0" />
            </radialGradient>
            {sheets.map(sheet => <clipPath key={sheet.name} id={`${id}-${sheet.name}`}>
              <rect x={sheet.x} y={sheet.y} width={sheet.width} height={699 - sheet.y} />
            </clipPath>)}
          </defs>
          <rect width="2800" height="699" fill={`url(#${id}-background)`} />
          <rect width="2800" height="699" fill={`url(#${id}-blue)`} />
          <rect width="2800" height="699" fill={`url(#${id}-violet)`} />
          {sheets.map(sheet => <g key={sheet.name} className="design-system-sheet" data-sheet={sheet.name} style={{ '--sheet-delay': `${sheet.delay}ms` } as CSSProperties}>
            <g clipPath={`url(#${id}-${sheet.name})`}><use href={`#${id}-source`} /></g>
          </g>)}
        </svg>
        {/* Resolve to the untouched cover once every sheet has arrived. */}
        <Image src={cover} alt="" fill unoptimized loading="eager" className="design-system-cover-rest"
          onLoad={() => { setCoverReady(true); onReady?.(); }}
          onAnimationEnd={event => {
            if (event.animationName === 'design-system-cover-settled') setSettled(true);
          }} />
      </div>
      <div className="design-system-fields-reveal" aria-hidden="true">
        {running && <DesignSystemFieldsPreview locale={locale} onReady={() => {
          fieldsLoaded.current += 1;
          if (fieldsLoaded.current >= 2) setFieldsReady(true);
        }} />}
      </div>
    </div>
  </div>;
}
