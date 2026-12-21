'use client';

import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Locale } from '@/data/types';
import './KampusPreview.css';

type Connection = EventTarget & { saveData?: boolean; effectiveType?: string };
type PlaybackControls = { toggle: () => void; posterReady: () => void };

/** A silent, on-demand preview. The poster remains visible until playback starts. */
export function KampusPreview({ locale, onReady, fit = 'cover', includeIntro = false }: { locale: Locale; onReady?: () => void; fit?: 'cover' | 'contain'; includeIntro?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const controls = useRef<PlaybackControls | null>(null);
  const posterLoaded = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [hasFrame, setHasFrame] = useState(false);
  const [failed, setFailed] = useState(false);
  const es = locale === 'es';

  useEffect(() => {
    const element = video.current;
    const container = host.current;
    if (!element || !container) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const connection = (navigator as Navigator & { connection?: Connection }).connection;
    const abort = new AbortController();
    let visible = false;
    let disposed = false;
    let broken = false;
    let blocked = false;
    let attempt = 0;
    let intent: 'auto' | 'play' | 'pause' = 'auto';

    const update = () => {
      const currentAttempt = ++attempt;
      const constrained = connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType ?? '');
      const allowed = intent === 'play' || (intent === 'auto' && !reduced.matches && !constrained && !blocked);
      if (!visible || document.hidden || !posterLoaded.current || !allowed || broken) {
        element.pause();
        return;
      }
      // Attach just one file, after it can actually be shown. No speculative video download.
      if (!element.getAttribute('src')) {
        element.src = matchMedia('(max-width: 700px)').matches
          ? (includeIntro ? '/videos/product-drop/tunnel-intro-v8-mobile.mp4' : '/videos/product-drop/tunnel-preview-mobile.mp4')
          : (includeIntro ? '/videos/product-drop/tunnel-intro-v8.mp4' : '/videos/product-drop/tunnel-preview.mp4');
      }
      element.muted = true;
      void element.play().catch(() => {
        if (disposed || currentAttempt !== attempt) return;
        blocked = true; // Autoplay can be denied; the same button offers explicit playback.
        intent = 'auto';
        setPlaying(false);
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      update();
    }, { threshold: [0, 0.2] });
    observer.observe(container);
    document.addEventListener('visibilitychange', update, { signal: abort.signal });
    reduced.addEventListener('change', update);
    connection?.addEventListener('change', update);
    element.addEventListener('playing', () => {
      if (disposed) return;
      setHasFrame(true);
      setPlaying(true);
    }, { signal: abort.signal });
    element.addEventListener('pause', () => {
      if (!disposed) setPlaying(false);
    }, { signal: abort.signal });
    element.addEventListener('error', () => {
      if (disposed) return;
      broken = true;
      setFailed(true);
      setPlaying(false);
    }, { signal: abort.signal });
    controls.current = {
      posterReady: update,
      toggle: () => {
        intent = element.paused ? 'play' : 'pause';
        blocked = false;
        update();
      },
    };
    return () => {
      disposed = true;
      ++attempt;
      controls.current = null;
      observer.disconnect();
      abort.abort();
      reduced.removeEventListener('change', update);
      connection?.removeEventListener('change', update);
      element.pause();
      element.removeAttribute('src');
      element.load();
    };
  }, [includeIntro]);

  return <div ref={host} className="kampus-preview">
    <Image
      src={includeIntro ? '/images/projects/product-drop/tunnel-intro-v8-poster.webp' : '/images/projects/product-drop/tunnel-preview-poster.webp'}
      alt={es ? 'Immersive Product Launch: recorrido por el túnel de zapatillas.' : 'Immersive Product Launch: a journey through the sneaker tunnel.'}
      fill
      preload
      sizes="(max-width: 700px) 100vw, (max-width: 1440px) calc(100vw - 96px), 1344px"
      className="lab-image"
      style={fit === 'contain' ? { objectFit: 'contain' } : undefined}
      onLoad={() => {
        posterLoaded.current = true;
        onReady?.();
        controls.current?.posterReady();
      }}
    />
    <video
      ref={video}
      className={`kampus-preview-video ${hasFrame && !failed ? 'has-frame' : ''}`}
      style={fit === 'contain' ? { objectFit: 'contain' } : undefined}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
    />
    {!failed && <button
      type="button"
      className="kampus-preview-control"
      onClick={() => controls.current?.toggle()}
      aria-label={playing ? (es ? 'Pausar vista previa' : 'Pause preview') : (es ? 'Reproducir vista previa' : 'Play preview')}
      title={playing ? (es ? 'Pausar vista previa' : 'Pause preview') : (es ? 'Reproducir vista previa' : 'Play preview')}
    >
      {playing ? <Pause size={12} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />}
      <span>{playing ? (es ? 'Pausar' : 'Pause') : (es ? 'Reproducir' : 'Play')}</span>
    </button>}
  </div>;
}
