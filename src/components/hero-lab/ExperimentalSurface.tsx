'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { Locale } from '@/data/types';
import './theme.css';
import './ImmersiveEntrance.css';

export function ExperimentalSurface({ locale, children }: { locale: Locale; children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname.replace(/\/$/, '') === `/${locale}`;
  const work = pathname.replace(/\/$/, '') === `/${locale}/work`;
  return <div className="home-lab-shell min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-zinc-200" data-home-variant={home ? 'v3' : undefined} data-site-theme={home || work ? 'immersive' : undefined}>{children}</div>;
}
