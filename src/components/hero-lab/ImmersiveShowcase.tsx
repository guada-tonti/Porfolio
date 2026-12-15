'use client';
import './lab.css';
import { PixelField } from './PixelField';
import { KampusPreview } from './KampusPreview';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Actions, CaseLink, ProjectImage, Role, Signature } from './Shared';
import type { LabProps } from './types';
export default function ImmersiveShowcase({locale,projects}:LabProps) {
 const [active,setActive]=useState(2); const [imageReady,setImageReady]=useState(false); const reduced=useReducedMotion();const es=locale==='es';const p=projects[active];
 return <section className="lab-root immersive">
  <PixelField />
  <div className="immersive-intro"><div><Role locale={locale}/><h1>
    <span className="immersive-title-line"><span>{es?'Las ideas merecen':'Ideas deserve'}</span></span>{' '}
    <span className="immersive-title-line"><span><em>{es?'cobrar vida.':'to come alive.'}</em></span></span>
   </h1></div><div><Actions locale={locale}/></div></div>
  <div className={`immersive-screen ${imageReady?'is-image-ready':''}`}><AnimatePresence initial={false} mode="sync"><motion.div key={p.id} className="immersive-frame" initial={{opacity:0,scale:reduced?1:1.025}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduced?0:0.45}}><>{p.id === 'product-drop' ? <KampusPreview locale={locale} onReady={()=>setImageReady(true)}/> : <ProjectImage project={p} priority onReady={()=>setImageReady(true)} sizes="(max-width: 700px) 100vw, 1200px"/>}</></motion.div></AnimatePresence><span className="immersive-count">0{active+1} / 05</span><span className="immersive-author">SELECTED PROJECTS</span></div>
  <div className="immersive-meta"><div aria-live="polite"><p className="lab-micro">{p.category} / {p.year}</p><h2>{p.title}</h2></div><CaseLink locale={locale} project={p}/></div>
  <div className="immersive-index" aria-label={es?'Proyectos destacados':'Featured projects'}>{projects.map((p,i)=><button key={p.id} onClick={()=>setActive(i)} aria-pressed={i===active}><span>0{i+1}</span>{p.title}<span aria-hidden="true">↗</span></button>)}</div><Signature locale={locale}/>
 </section>;
}
