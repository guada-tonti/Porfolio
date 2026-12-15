'use client';
import dynamic from 'next/dynamic';
import type { ReactNode } from 'react';
import type { LabProps } from './types';
import { useHeroVersion } from './version-store';
import './lab.css';
const loading=()=> <div className="lab-loading" role="status" aria-label="Loading home exploration"/>;
const Immersive=dynamic(()=>import('./ImmersiveShowcase'),{loading});
export function HeroLab({original,...props}:LabProps & {original:ReactNode}) {
 const version=useHeroVersion();if(version==='pending')return loading();
 return version==='v3'?<Immersive {...props}/>:original;
}
