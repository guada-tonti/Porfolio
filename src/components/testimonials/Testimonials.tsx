'use client';

import React, { useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion } from 'framer-motion';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Locale, Testimonial } from '@/data/types';
import { testimonials as allTestimonials, dictionaries } from '@/data/content';
import './Testimonials.css';

const testimonials = allTestimonials.filter(item => !item.hidden);

interface TestimonialsProps {
  currentLocale: Locale;
}

export function Testimonials({ currentLocale }: TestimonialsProps) {
  const dict = dictionaries[currentLocale];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const layout = useRef({ step: 0, leading: 1 });
  const selected = useRef(0);
  const busy = useRef(false);
  const sequence = useRef(0);
  const playback = useRef<ReturnType<typeof animate> | null>(null);
  const x = useMotionValue(0);
  const reducedMotion = useReducedMotion();
  const duration = reducedMotion ? 0 : 0.65;
  const easing = [0.22, 1, 0.36, 1] as const;
  // Two clones on either end keep the visible three-slide window intact at the loop boundary.
  const slides = Array.from({ length: testimonials.length + 4 }, (_, slot) => {
    const index = (slot - 2 + testimonials.length) % testimonials.length;
    return { item: testimonials[index], index, slot };
  });

  useLayoutEffect(() => {
    const element = viewport.current;
    if (!element) return;
    const measure = () => {
      const desktop = matchMedia('(min-width: 768px)').matches;
      const width = element.clientWidth;
      const step = desktop ? (width + 48) / 3 : width + 24;
      layout.current = { step, leading: desktop ? 1 : 2 };
      ++sequence.current;
      playback.current?.stop();
      x.set(-(selected.current + layout.current.leading) * step);
      busy.current = false;
      setIsAnimating(false);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => {
      observer.disconnect();
      playback.current?.stop();
    };
  }, [x]);

  const goTo = (target: number) => {
    if (busy.current || !layout.current.step || target === selected.current) return;
    const index = (target + testimonials.length) % testimonials.length;
    busy.current = true;
    setIsAnimating(true);
    selected.current = index;
    setCurrentIndex(index);
    const token = ++sequence.current;
    const { step, leading } = layout.current;
    playback.current = animate(x, -(target + leading) * step, {
      duration, ease: easing,
      onComplete: () => {
        if (sequence.current !== token) return;
        // Reposition identical clones offscreen without animating across the entire list.
        x.set(-(index + leading) * step);
        busy.current = false;
        setIsAnimating(false);
      },
    });
  };

  const handlePrev = () => goTo(selected.current - 1);
  const handleNext = () => goTo(selected.current + 1);

  // Render Platform badge icon
  const renderPlatformBadge = (platform: Testimonial['platform']) => {
    if (platform === 'linkedin') {
      return (
        <span
          className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-[2px] bg-[#0077b5] text-white font-bold text-[8px] leading-none"
          title="LinkedIn"
        >
          in
        </span>
      );
    }
    if (platform === 'telegram') {
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" role="img" aria-label="Telegram">
          <title>Telegram</title>
          <circle cx="12" cy="12" r="12" fill="#26A5E4" />
          <path d="m5.2 11.6 12.6-4.9c.6-.2 1.1.1.9.9l-2.1 10c-.1.7-.6.8-1.1.5l-3.2-2.4-1.6 1.5c-.2.2-.3.3-.6.3l.2-3.3 6-5.4c.3-.2-.1-.4-.4-.2l-7.4 4.7-3.2-1c-.7-.2-.7-.6-.1-.8Z" fill="white" />
        </svg>
      );
    }
    if (platform === 'slack') {
      return (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" role="img" aria-label="Slack">
          <title>Slack</title>
          <g fill="#36C5F0">
            <rect x="2" y="7" width="10" height="4" rx="2" />
            <path d="M10 1a2 2 0 0 0 0 4h2V3a2 2 0 0 0-2-2Z" />
          </g>
          <g fill="#2EB67D">
            <rect x="13" y="1" width="4" height="10" rx="2" />
            <path d="M23 9a2 2 0 0 0-4 0v2h2a2 2 0 0 0 2-2Z" />
          </g>
          <g fill="#ECB22E">
            <rect x="13" y="13" width="10" height="4" rx="2" />
            <path d="M15 23a2 2 0 0 0 0-4h-2v2a2 2 0 0 0 2 2Z" />
          </g>
          <g fill="#E01E5A">
            <rect x="7" y="13" width="4" height="10" rx="2" />
            <path d="M1 15a2 2 0 0 0 4 0v-2H3a2 2 0 0 0-2 2Z" />
          </g>
        </svg>
      );
    }
    return null;
  };

  return (
    <section className="w-full border-t border-zinc-200/80 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-12 md:pt-16 pb-20 md:pb-28">
        {/* Section Header: Section label on left, Carousel controls on top-right */}
        <div className="flex items-center justify-between mb-12 md:mb-16">
          <h2 className="text-[11px] font-mono tracking-widest text-zinc-400 uppercase">
            {dict.testimonials.sectionTitle}
          </h2>

          {/* Carousel Arrows */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              aria-label={currentLocale === 'es' ? 'Recomendación anterior' : 'Previous testimonial'}
              disabled={isAnimating}
              className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-700 hover:text-black transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              aria-label={currentLocale === 'es' ? 'Siguiente recomendación' : 'Next testimonial'}
              disabled={isAnimating}
              className="w-8 h-8 rounded-full border border-zinc-200 hover:border-zinc-900 flex items-center justify-center text-zinc-700 hover:text-black transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-black"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative w-full">
          <div ref={viewport} className="testimonials-viewport" role="region" aria-roledescription="carousel"
            aria-label={dict.testimonials.sectionTitle}>
          <motion.div className="testimonials-track" style={{ x }}>
            {slides.map(({ item, index: idx, slot }) => {
              const isActive = idx === currentIndex;
              const isVisible = slot >= currentIndex + 1 && slot <= currentIndex + 3;
              return (
                <motion.div
                  key={`${item.id}-${slot}`}
                  onClick={() => {
                    const distance = slot - (currentIndex + 2);
                    if (Math.abs(distance) === 1) goTo(selected.current + distance);
                  }}
                  className="testimonials-slide flex flex-col items-center text-center cursor-pointer"
                  animate={{ scale: isActive ? 1 : 0.95, opacity: isActive ? 1 : 0.4 }}
                  transition={{ duration, ease: easing }}
                  initial={false}
                  aria-hidden={!isVisible}
                  inert={!isVisible}
                >
                  {/* Quote */}
                  <p className="text-[13px] md:text-[15px] font-normal text-zinc-700 leading-relaxed max-w-sm mb-6 min-h-[90px] flex items-center justify-center">
                    {item.quote[currentLocale]}
                  </p>

                  {/* Profile & Metadata */}
                  <div className="flex items-center gap-3">
                    {/* Small circular profile picture avatar */}
                    <div className="w-8 h-8 rounded-full bg-zinc-200 border border-zinc-300 flex items-center justify-center overflow-hidden shrink-0">
                      {item.avatar ? (
                        <Image src={item.avatar} alt={item.author} width={32} height={32} sizes="32px" className="h-full w-full object-cover" />
                      ) : (
                        <span className="text-xs font-semibold text-zinc-600">
                          {item.author.charAt(0)}
                        </span>
                      )}
                    </div>

                    {/* Author, metadata and platform */}
                    <div className="text-left">
                      <div className="flex items-center gap-1.5 text-xs">
                        {item.sourceUrl ? (
                          <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer"
                            className="font-bold text-zinc-950 hover:underline underline-offset-2"
                            onClick={(event) => event.stopPropagation()}>
                            {item.author}
                          </a>
                        ) : (
                          <span className="font-bold text-zinc-950">{item.author}</span>
                        )}
                        <span className="text-zinc-400 font-normal">{dict.testimonials.onLabel}</span>
                        {renderPlatformBadge(item.platform)}
                      </div>
                      <p className="text-[11px] text-zinc-500">
                        {item.relationship[currentLocale]}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
          </div>

          {/* Mobile indicators dots */}
          <div className="flex md:hidden items-center justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                disabled={isAnimating}
                aria-label={currentLocale === 'es' ? `Ir a recomendación ${i + 1}` : `Go to testimonial ${i + 1}`}
                aria-current={i === currentIndex ? 'true' : undefined}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === currentIndex ? 'w-4 bg-zinc-900' : 'bg-zinc-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
