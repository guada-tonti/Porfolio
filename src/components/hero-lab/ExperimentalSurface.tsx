'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { Locale } from '@/data/types';
import './theme.css';
import './ImmersiveEntrance.css';

export function ExperimentalSurface({ locale, children }: { locale: Locale; children: ReactNode }) {
  const pathname = usePathname();
  const route = pathname.replace(/\/$/, '');
  const home = route === `/${locale}`;
  const learningArticle = route.startsWith(`/${locale}/learning/`);
  const projectDetail = route.startsWith(`/${locale}/work/`);
  const immersive = projectDetail || home || ['work', 'resume', 'about', 'learning', 'contact'].some(section => route === `/${locale}/${section}`);
  return <div className="home-lab-shell min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-zinc-200" data-home-variant={home ? 'v3' : undefined} data-site-theme={immersive ? 'immersive' : undefined} data-header-layout={immersive || learningArticle ? 'wide' : undefined} data-project-detail={projectDetail ? 'true' : undefined} data-work-catalog={route === `/${locale}/work` ? 'true' : undefined}>{children}</div>;
}
