'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { BrandLogo } from '@/components/header/BrandLogo';
import { PixelField } from './PixelField';
import type { Locale } from '@/data/types';
import './HomeIntro.css';

type Phase = 'writing' | 'holding' | 'leaving' | 'complete';
const IntroReady = createContext(true);
export const useHomeIntroReady = () => useContext(IntroReady);

/** One bounded signature on entry; the mounted page can prepare its images underneath. */
export function HomeIntro({ active, locale, children }: { active: boolean; locale: Locale; children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>('writing');
  const [skipped, setSkipped] = useState(false);
  const running = active && phase !== 'complete';
  const es = locale === 'es';
  const skip = () => { setSkipped(true); setPhase('complete'); };

  useEffect(() => {
    if (!active || phase === 'complete') return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => { setSkipped(true); setPhase('complete'); };
    const onPreference = () => { if (preference.matches) finish(); };
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') finish(); };
    // CSS also bypasses the overlay before hydration for reduced-motion visitors.
    const frame = requestAnimationFrame(onPreference);
    const timer = setTimeout(() => {
      if (phase === 'holding') setPhase('leaving');
      else setPhase('complete');
    }, phase === 'holding' ? 200 : phase === 'leaving' ? 450 : 4500);
    preference.addEventListener('change', onPreference);
    window.addEventListener('keydown', onKey);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      preference.removeEventListener('change', onPreference);
      window.removeEventListener('keydown', onKey);
    };
  }, [active, phase]);

  return <IntroReady value={!running}>
    <div className="portfolio-intro" data-home-intro={active || undefined} data-intro-state={running ? phase : 'complete'} data-intro-skipped={skipped || undefined}>
      <div className="portfolio-intro-content" inert={running}>{children}</div>
      {running && <div className="portfolio-loader" data-phase={phase} data-pixel-field-host>
        <PixelField />
        <span role="status" className="sr-only">{es ? 'Cargando el portfolio de Guada Tonti' : 'Loading Guada Tonti’s portfolio'}</span>
        <div className="portfolio-loader-mark">
          <BrandLogo animateOnLoad waitForImage durationMs={1850} onWritingComplete={() => setPhase(current => current === 'writing' ? 'holding' : current)} />
        </div>
        <button type="button" className="portfolio-loader-skip" onClick={skip} aria-label={es ? 'Omitir introducción' : 'Skip introduction'}>
          {es ? 'Omitir' : 'Skip'}<ArrowRight size={13} aria-hidden="true" />
        </button>
      </div>}
    </div>
  </IntroReady>;
}
