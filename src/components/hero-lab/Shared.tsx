import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { dictionaries } from '@/data/content';
import type { Locale } from '@/data/types';
import type { LabProject } from './types';
export function ProjectImage({project,priority=false,sizes='(max-width: 700px) 90vw, 50vw',onReady}:{project:LabProject;priority?:boolean;sizes?:string;onReady?:()=>void}) {
  return <Image src={project.image} alt={project.title} fill sizes={sizes} priority={priority} onLoad={onReady} className="lab-image" style={project.id === 'poap-moments-redesign' ? { objectFit: 'contain', backgroundColor: '#fff', scale: '1.3' } : undefined} />;
}
export function Role({locale}:{locale:Locale}) { return <p className="lab-role">{dictionaries[locale].hero.tagline}</p>; }
export function Actions({locale}:{locale:Locale}) { const h=dictionaries[locale].hero; return <div className="lab-actions"><Link href={`/${locale}/work`}>{h.exploreWork}<ArrowUpRight size={15} aria-hidden="true" /></Link><Link href={`/${locale}/resume`}>{h.viewResume}</Link></div>; }
export function Signature({locale}:{locale:Locale}) { return <div className="lab-signature"><span>Guada Tonti — Buenos Aires</span><span>{locale==='es'?'Freelance y contratos · Worldwide':'Freelance & contracts · Worldwide'}</span></div>; }
export function CaseLink({locale,project}:{locale:Locale;project:LabProject}) { return <Link className="lab-case" href={`/${locale}/work/${project.slug}`}>{locale==='es'?'Ver proyecto':'View project'}<ArrowUpRight size={16} aria-hidden="true" /></Link>; }
