'use client';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { Locale } from '@/data/types';
import { useHeroVersion } from './version-store';
import './theme.css';
export function DevelopmentSurface({locale,children}:{locale:Locale;children:ReactNode}) {
 const version=useHeroVersion(); const pathname=usePathname();
 const home=pathname.replace(/\/$/,'')===`/${locale}`;
 return <div className="home-lab-shell min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-zinc-200" data-home-variant={home && version==='v3'?'v3':'v0'}>{children}</div>;
}
