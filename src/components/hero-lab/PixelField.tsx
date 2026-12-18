'use client';

import { useEffect, useRef } from 'react';
import './PixelField.css';
import { useColorMode } from './colorMode';

const STEP = 9;
const LIFETIME = 2200;
type Trace = { x: number; y: number; time: number };

/** A static halftone field with short-lived, grid-aligned pointer impulses. */
export function PixelField({ viewport = false }: { viewport?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const mode = useColorMode();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.closest('section');
    const surface = viewport ? canvas?.parentElement : host;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !host || !surface || !ctx) return;
    const palette = getComputedStyle(canvas);
    const pink = palette.getPropertyValue('--lab-trace-pink').trim() || '#b45e86';
    const violet = palette.getPropertyValue('--lab-trace-violet').trim() || '#7c65bd';
    const aqua = palette.getPropertyValue('--lab-trace-aqua').trim() || '#459d99';
    const background = document.createElement('canvas');
    const ink = background.getContext('2d');
    if (!ink) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const abort = new AbortController();
    let width = 0, height = 0, columns = 0, rows = 0;
    let ratio = 1;
    let bounds = surface.getBoundingClientRect();
    let heat = new Float32Array(0);
    let trace: Trace[] = [];
    let frame = 0;
    let visible = true;
    let last: Trace | null = null;

    const restore = () => {
      ctx.clearRect(0, 0, width, height);
      if (background.width && background.height) ctx.drawImage(background, 0, 0, width, height);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      trace = [];
      last = null;
      restore();
    };
    const render = (now: number) => {
      frame = 0;
      restore();
      if (!visible || document.hidden || reduced.matches || !fine.matches) return;
      trace = trace.filter(point => now - point.time < LIFETIME);
      if (!trace.length) return;
      heat.fill(0);
      const radius = width < 700 ? 70 : 100;
      // Only visit cells around the short trail, rather than testing every cell against it.
      for (const point of trace) {
        const age = now - point.time;
        const decay = Math.exp(-age / 600) * Math.min(1, (LIFETIME - age) / 350);
        const minX = Math.max(0, Math.floor((point.x - radius) / STEP));
        const maxX = Math.min(columns - 1, Math.ceil((point.x + radius) / STEP));
        const minY = Math.max(0, Math.floor((point.y - radius) / STEP));
        const maxY = Math.min(rows - 1, Math.ceil((point.y + radius) / STEP));
        for (let row = minY; row <= maxY; row++) {
          for (let col = minX; col <= maxX; col++) {
            const dx = col * STEP + STEP / 2 - point.x;
            const dy = row * STEP + STEP / 2 - point.y;
            const distance = Math.sqrt(dx * dx + dy * dy) / radius;
            if (distance < 1) heat[row * columns + col] += (1 - distance) ** 2 * decay * 0.65;
          }
        }
      }
      // Muted relatives of the logo's pink, violet and aqua hover colors.
      const anchor = last ?? trace[trace.length - 1];
      const tint = ctx.createLinearGradient(anchor.x - 100, anchor.y - 40, anchor.x + 100, anchor.y + 40);
      tint.addColorStop(0, pink);
      tint.addColorStop(0.48, violet);
      tint.addColorStop(1, aqua);
      ctx.fillStyle = tint;
      ctx.strokeStyle = tint;
      ctx.lineWidth = 0.75;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const value = Math.min(1, heat[row * columns + col]);
          if (value < 0.025) continue;
          const size = 1.5 + Math.sqrt(value) * 4.5;
          const x = col * STEP + STEP / 2 - size / 2;
          const y = row * STEP + STEP / 2 - size / 2;
          ctx.globalAlpha = mode === 'light' ? Math.min(0.34, value * 0.40) : Math.min(0.28, value * 0.34);
          if (mode === 'light' || value > 0.28) ctx.fillRect(x, y, size, size);
          else ctx.strokeRect(x, y, size, size);
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(render);
    };
    const resize = () => {
      bounds = surface.getBoundingClientRect();
      const nextWidth = Math.round(bounds.width);
      const nextHeight = Math.round(bounds.height);
      const nextRatio = Math.min(devicePixelRatio || 1, 1.5);
      if (width === nextWidth && height === nextHeight && ratio === nextRatio) return;
      width = nextWidth; height = nextHeight; ratio = nextRatio;
      columns = Math.ceil(width / STEP); rows = Math.ceil(height / STEP);
      heat = new Float32Array(columns * rows);
      canvas.width = background.width = Math.ceil(width * ratio);
      canvas.height = background.height = Math.ceil(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ink.setTransform(ratio, 0, 0, ratio, 0, 0);
      ink.clearRect(0, 0, width, height);
      const gridInk = getComputedStyle(canvas).getPropertyValue('--lab-grid-ink').trim() || '#b2b6ab';
      ink.fillStyle = gridInk; ink.strokeStyle = gridInk; ink.lineWidth = 0.6;
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < columns; col++) {
          const x = col * STEP + STEP / 2;
          const y = row * STEP + STEP / 2;
          // Broad, interference-like waves; no random positions or perpetual animation.
          const wave = (Math.sin(x * 0.009 + Math.sin(y * 0.008) * 1.8)
            + Math.sin(y * 0.011 - x * 0.003) + 2) / 4;
          const intensity = wave ** 1.7;
          const size = 0.65 + intensity * 2.4;
          ink.globalAlpha = 0.04 + intensity * 0.15;
          if (mode !== 'light' && intensity > 0.57) ink.strokeRect(x - size / 2, y - size / 2, size, size);
          else ink.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
      ink.globalAlpha = 1;
      canvas.dataset.ready = 'true';
      stop();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduced.matches || !fine.matches || !visible || document.hidden) return;
      bounds = surface.getBoundingClientRect();
      const point = { x: event.clientX - bounds.left, y: event.clientY - bounds.top, time: performance.now() };
      const distance = last ? Math.hypot(point.x - last.x, point.y - last.y) : 0;
      // Interpolate fast movement to make a continuous stroke, without an unbounded history.
      const samples = last ? Math.min(10, Math.max(1, Math.ceil(distance / 15))) : 1;
      for (let i = 1; i <= samples; i++) trace.push(last
        ? { x: last.x + (point.x - last.x) * i / samples, y: last.y + (point.y - last.y) * i / samples, time: point.time }
        : point);
      trace = trace.slice(-56);
      last = point;
      if (!frame) frame = requestAnimationFrame(render);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(surface);
    const visibility = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (!visible) stop();
    });
    visibility.observe(host);
    host.addEventListener('pointermove', move, { passive: true, signal: abort.signal });
    host.addEventListener('pointerleave', () => { last = null; }, { signal: abort.signal });
    document.addEventListener('visibilitychange', stop, { signal: abort.signal });
    reduced.addEventListener('change', stop);
    fine.addEventListener('change', stop);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect(); visibility.disconnect(); abort.abort();
      reduced.removeEventListener('change', stop); fine.removeEventListener('change', stop);
    };
  }, [viewport, mode]);

  return <div className="pixel-field" aria-hidden="true"><canvas ref={ref} /></div>;
}
