'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import type { Locale } from '@/data/types';
import './MomentsCapsulesPreview.css';

const base = '/images/projects/moments-capsules/';
const asset = (name: string) => base + name;
const capsules = [
  { key: 'ethcc', title: 'EthCC [7]', badge: 'ethcc-imgArtworkEthCc7.webp', users: ['poap.eth', 'woocash', 'poap.eth', 'lucas-poapfr.eth'] },
  { key: 'denver', title: 'EthDenver 2024', badge: 'denver-imgArtworkEthDenver24.webp', users: ['lucas-poapfr.eth', 'thatguyfrom.eth', 'poap.eth', 'poap.eth'] },
  { key: 'ethcc', title: 'EthCC [7]', badge: 'ethcc-imgArtworkEthCc7.webp', users: ['poap.eth', 'woocash', 'poap.eth', 'lucas-poapfr.eth'] },
] as const;

// Coordinates and source artwork come from the capsule variants in Figma.
// A repeated first capsule makes the end of the scrolling page loop seamlessly.
const cards = [
  { x: 334, y: 54, w: 216, h: 304, angle: 6.14, image: 'imgImage3' },
  { x: 955, y: 62, w: 216, h: 304, angle: -7.7, image: 'imgImage2' },
  { x: 401, y: 466, w: 216, h: 150, angle: -12, image: 'imgImage1' },
  { x: 892, y: 491, w: 216, h: 107, angle: 2, image: 'imgImage' },
];

function Capsule({ index, onReady }: { index: number; onReady?: () => void }) {
  const capsule = capsules[index % capsules.length];
  const id = useId().replace(/:/g, '');
  return <svg viewBox="0 0 1512 702" className={`moments-capsule moments-capsule-${index}`} aria-hidden="true">
    <defs>
      <clipPath id={`${id}-badge`}><circle cx="756" cy="214" r="68" /></clipPath>
      <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#000" stopOpacity="0" />
        <stop offset="1" stopColor="#000" stopOpacity=".75" />
      </linearGradient>
      {cards.map((card, i) => <clipPath key={i} id={`${id}-card-${i}`}><rect width={card.w} height={card.h} rx="9" /></clipPath>)}
    </defs>
    <g className="moments-cocarda">
      <image href={asset('ethcc-imgCocarda.svg')} x="473" y="72" width="556" height="557" />
    </g>
    <g className="moments-confetti">
      <image href={asset('ethcc-imgGroup.svg')} x="194" y="128" width="76" height="61" />
      <image href={asset('ethcc-imgGroup6.svg')} x="1169" y="207" width="79" height="62" />
      <image href={asset('ethcc-imgVector.svg')} x="499" y="297" width="20" height="20" />
      <image href={asset('ethcc-imgVector1.svg')} x="675" y="73" width="23" height="23" />
      <image href={asset('ethcc-imgVector3.svg')} x="491" y="73" width="40" height="47" />
      <image href={asset('ethcc-imgVector3.svg')} x="1220" y="467" width="29" height="35" />
      <image href={asset('ethcc-imgVector3.svg')} x="341" y="428" width="26" height="31" />
      <image href={asset('ethcc-imgVector.svg')} x="834" y="53" width="27" height="27" />
      <circle cx="613" cy="87" r="4" fill="#c1e7ee" stroke="#473e6b" />
      <circle cx="919" cy="67" r="4" fill="#eac9f8" stroke="#473e6b" />
      <circle cx="437" cy="412" r="4" fill="#b5aeff" stroke="#473e6b" />
    </g>
    {cards.map((card, i) => <g key={i} transform={`translate(${card.x} ${card.y})`}>
      <g className={`moments-floating-card moments-floating-card-${i}`}>
        <g transform={`rotate(${card.angle} ${card.w / 2} ${card.h / 2})`}>
          <rect width={card.w} height={card.h} rx="9" fill="#dddaff" className="moments-card-shadow" />
          <g clipPath={`url(#${id}-card-${i})`}>
            <image href={asset(`${capsule.key}-${card.image}.webp`)} width={card.w} height={card.h} preserveAspectRatio="xMidYMid slice" />
            <rect y={card.h - 75} width={card.w} height="75" fill={`url(#${id}-shade)`} />
            <circle cx="12" cy={card.h - 27} r="5" fill="#d8f2c8" />
            <text x="21" y={card.h - 24} fill="#fff" fontSize="9" fontWeight="700">{capsule.users[i]}</text>
            <text x="7" y={card.h - 10} fill="#f5f4ff" fontSize="7.5">1 month ago · {capsule.title}</text>
          </g>
        </g>
      </g>
    </g>)}
    <g className="moments-capsule-center">
      <circle cx="756" cy="214" r="79" fill="#fff" stroke="#b5aeff" />
      <image href={asset(capsule.badge)} x="688" y="146" width="136" height="136" clipPath={`url(#${id}-badge)`} onLoad={index === 0 ? onReady : undefined} />
      <text x="756" y="331" textAnchor="middle" fill="#797292" fontSize="14">Featured Capsule</text>
      <text x="756" y="369" textAnchor="middle" fill="#473e6b" fontSize="30" fontWeight="700">{capsule.title}</text>
      <rect x="668" y="420" width="176" height="34" rx="17" fill="#dddaff" />
      <rect x="668" y="414" width="176" height="34" rx="17" fill="#fff" stroke="#5e58a5" />
      <text x="696" y="436" fill="#5e58a5" fontSize="16" fontWeight="600">34 Moments</text>
      <path d="M806 431h18m-7-7 7 7-7 7" fill="none" stroke="#5e58a5" strokeWidth="2" />
    </g>
  </svg>;
}

export function MomentsCapsulesPreview({ locale, onReady }: { locale: Locale; onReady?: () => void }) {
  const host = useRef<HTMLDivElement>(null);
  const toggle = useRef<(() => void) | null>(null);
  const [running, setRunning] = useState(false);
  const es = locale === 'es';

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let intent: 'auto' | 'play' | 'pause' = 'auto';
    const update = () => setRunning(visible && !document.hidden && (intent === 'play' || (intent === 'auto' && !reduced.matches)));
    toggle.current = () => {
      intent = intent === 'pause' || (intent === 'auto' && reduced.matches) ? 'play' : 'pause';
      update();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .2;
      update();
    }, { threshold: [0, .2] });
    observer.observe(container);
    document.addEventListener('visibilitychange', update);
    reduced.addEventListener('change', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
      reduced.removeEventListener('change', update);
      toggle.current = null;
    };
  }, []);

  return <div ref={host} className="moments-capsules-preview" data-running={running}>
    <div className="moments-fixed-waves" aria-hidden="true" />
    <div className="moments-page" role="img" aria-label={es ? 'POAP Moments: tres cápsulas de recuerdos que se activan al desplazarse por la página.' : 'POAP Moments: three memory capsules activating as the page scrolls.'}>
      <div className="moments-page-track">
        {[0, 1, 2, 3].map(index => <Capsule key={index} index={index} onReady={onReady} />)}
      </div>
    </div>
    <button type="button" className="kampus-preview-control moments-preview-control" onClick={() => toggle.current?.()}
      aria-label={running ? (es ? 'Pausar animación de cápsulas' : 'Pause capsule animation') : (es ? 'Reproducir animación de cápsulas' : 'Play capsule animation')}>
      {running ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
      <span>{running ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}</span>
    </button>
  </div>;
}
