'use client';
import { usePathname,useRouter } from 'next/navigation';
import { changeHeroVersion,useHeroVersion,type Version } from './version-store';
import type { Locale } from '@/data/types';
import './lab.css';
export function VersionSelector({locale}:{locale:Locale}) {
 const current=useHeroVersion(); const pathname=usePathname();const router=useRouter();const immersive=current==='v3';
 const select=(value:Version)=>{
  if(pathname.replace(/\/$/,'')===`/${locale}`)changeHeroVersion(value);
  else {try{localStorage.setItem('portfolio-hero-experiment',value);}catch{} router.push(`/${locale}?hero=${value}`);}
 };
 return <div className="lab-version-switch">
  <span aria-hidden="true" data-active={!immersive}>V0</span>
  <button type="button" role="switch" aria-checked={immersive} aria-label={locale==='es'?'Home inmersiva V3':'Immersive home V3'} title={locale==='es'?'Alternar entre V0 original y V3 inmersiva':'Switch between original V0 and immersive V3'} onClick={()=>select(immersive?'v0':'v3')}><span/></button>
  <span aria-hidden="true" data-active={immersive}>V3</span>
 </div>;
}
