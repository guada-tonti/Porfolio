'use client';

import Image from 'next/image';
import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import type { Locale } from '@/data/types';
import './DesignSystemOpening.css';

const cover = '/images/projects/poap-design-system/opening-cover-v4.webp';
// Each HTML viewport contains only its own visible paper region. Avoid animating
// SVG <use> instances of the complete cover: their clipping can expose other sheets.
const sheets = [
  { name: 'buttons', x: 1017, y: 225, width: 799, delay: 300 },
  { name: 'fields', x: 508, y: 340, width: 509, delay: 460 },
  { name: 'spacing', x: 1816, y: 340, width: 519, delay: 620 },
  { name: 'color', x: 112, y: 409, width: 396, delay: 780 },
  { name: 'typography', x: 2335, y: 409, width: 387, delay: 940 },
];

function OpeningComposition({ locale }: { locale: Locale }) {
  const host = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, '');
  const [ready, setReady] = useState(false);
  const loadedSheets = useRef(new Set<string>());
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let visible = false;
    const update = () => setRunning(visible && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      update();
    }, { threshold: [0, .2] });
    observer.observe(element);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  return <div ref={host} className="design-system-opening rounded-xl border border-zinc-200/80"
    data-running={ready && running} role="img"
    aria-label={locale === 'es' ? 'POAP Design System: las hojas de documentación aparecen sobre el fondo, primero la central y luego las de los costados.' : 'POAP Design System: documentation sheets rise over the background, starting with the center sheet and then the sides.'}>
    <svg viewBox="0 0 2800 1080" className="design-system-opening-svg" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-color`}>
          <stop stopColor="#d7f0f6" /><stop offset=".5" stopColor="#eddbf7" /><stop offset="1" stopColor="#cfcbff" />
        </linearGradient>
        <linearGradient id={`${id}-fade`} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" />
        </linearGradient>
        <path id={`${id}-star`} d="M0-28Q0 0 28 0Q0 0 0 28Q0 0-28 0Q0 0 0-28Z" fill="#fff" />
      </defs>
      <rect width="2800" height="1080" fill={`url(#${id}-color)`} />
      <rect width="2800" height="1080" fill={`url(#${id}-fade)`} />
      <use href={`#${id}-star`} transform="translate(1198 86)" />
      <use href={`#${id}-star`} transform="translate(379 303)" />
      <use href={`#${id}-star`} transform="translate(2618 339)" />
    </svg>
    {sheets.map(sheet => <div key={sheet.name} className="design-system-opening-sheet" data-sheet={sheet.name} aria-hidden="true"
      style={{
        left: `${sheet.x / 2800 * 100}%`, top: `${sheet.y / 1080 * 100}%`,
        width: `${sheet.width / 2800 * 100}%`, height: `${(1080 - sheet.y) / 1080 * 100}%`,
        '--sheet-delay': `${sheet.delay}ms`,
      } as CSSProperties}>
      <Image src={cover} alt="" width={2800} height={1080} unoptimized loading="eager"
        onLoad={() => {
          loadedSheets.current.add(sheet.name);
          if (loadedSheets.current.size === sheets.length) setReady(true);
        }}
        style={{ position: 'absolute', maxWidth: 'none',
          width: `${2800 / sheet.width * 100}%`, height: `${1080 / (1080 - sheet.y) * 100}%`,
          left: `${-sheet.x / sheet.width * 100}%`, top: `${-sheet.y / (1080 - sheet.y) * 100}%`,
        }} />
    </div>)}
  </div>;
}

export function DesignSystemOpening({ locale }: { locale: Locale }) {
  const [visit, setVisit] = useState(0);
  // Reset for the next visit even when Next keeps this route in Activity.
  useLayoutEffect(() => () => setVisit(current => current + 1), []);
  return <OpeningComposition key={visit} locale={locale} />;
}
