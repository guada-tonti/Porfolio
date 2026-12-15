'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { Locale } from '@/data/types';
import './theme.css';
import { HomeIntro } from './HomeIntro';

export function ExperimentalSurface({ locale, children }: { locale: Locale; children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname.replace(/\/$/, '') === `/${locale}`;
  return <div className="home-lab-shell min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-zinc-200" data-home-variant={home ? 'v3' : undefined}><HomeIntro active={home} locale={locale}>{children}</HomeIntro></div>;
}
