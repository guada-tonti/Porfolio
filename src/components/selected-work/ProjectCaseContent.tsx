import Image from 'next/image';
import type { ReactNode } from 'react';
import type { Locale } from '@/data/types';
import { dictionaries } from '@/data/content';

// Optical sizes compensate for each mark's proportions and internal whitespace.
const toolLogoSizes: Record<string, number> = {
  lovable: 21,
  electron: 26,
  react: 28,
  vite: 24,
  supabase: 22,
  'gpt-image': 32,
  chatgpt: 32,
  'gemini-image': 24,
  figma: 24,
  illustrator: 22,
  photoshop: 22,
  indesign: 22,
  notion: 22,
  sketch: 23,
  antigravity: 23,
  posthog: 26,
  'google-search-console': 27,
  'bing-webmaster': 32,
  'google-flow': 32,
  rive: 24,
  p5js: 25,
};

export function ProjectCaseContent({ locale, about, aboutTitle, role, overview, challenge, process, results, resultsNote, links, afterFirstChallengeParagraph, afterResults, tools = [] }: {
  locale: Locale; about: string; aboutTitle?: string; role?: string; overview?: string; challenge?: string;
  process?: string; results?: string; resultsNote?: string; links?: ReactNode; afterFirstChallengeParagraph?: ReactNode; afterResults?: ReactNode; tools?: { id: string; name: string; display?: 'text' }[];
}) {
  const labels = dictionaries[locale].projectDetail;
  const pending = locale === 'es' ? 'Contenido por completar.' : 'Content to be added.';
  const heading = 'text-xs font-mono tracking-wider text-zinc-400 uppercase mb-3';
  const paragraphs = (text: string) => text.split('\n\n').map((paragraph, index) => (
    <p key={index} className="text-base text-zinc-700 leading-relaxed">
      {paragraph.split(/(\*\*.*?\*\*)/g).map((part, i) => part.startsWith('**') && part.endsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> : part)}
    </p>
  ));
  return <div className="mb-14">
    <section className="pt-8 mb-10">
      <h2 className={heading}>{aboutTitle ?? (locale === 'es' ? 'Sobre el proyecto' : 'About the project')}</h2>
      <div className="space-y-6">{paragraphs(about)}</div>
    </section>
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-14">
      <aside className="md:col-span-4">
        <h2 className={heading}>{labels.role}</h2>
        <p className="text-sm font-medium text-zinc-900 leading-relaxed">{role || pending}</p>
        <section className="mt-8">
          <h2 className={heading}>{dictionaries[locale].toolsTechnologiesTitle}</h2>
          {tools.length > 0 ? (
            <ul className="flex flex-wrap gap-x-6 gap-y-4">
              {tools.map(tool => (
                <li key={tool.id} data-tool={tool.id} tabIndex={0} aria-label={tool.name} className={`group/tool relative flex h-6 shrink-0 items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-zinc-500 focus-visible:ring-offset-4 ${tool.display === 'text' ? 'w-auto rounded-full border border-zinc-200 px-2.5 text-[10px] text-zinc-600' : 'w-6 rounded-sm'}`}>
                  {tool.display === 'text' ? <span>{tool.name}</span> : <Image src={`/images/tools/${tool.id}.svg`} alt={tool.name} width={32} height={32} style={{ width: toolLogoSizes[tool.id] ?? 24, height: toolLogoSizes[tool.id] ?? 24 }} className={`shrink-0 max-w-none object-contain ${tool.id === 'google-flow' ? 'invert' : ''}`} />}
                  <span aria-hidden="true" className="pointer-events-none invisible absolute top-[calc(100%+8px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded px-2 py-1 text-[11px] font-normal leading-[1.4] text-white bg-[#20202b] group-hover/tool:visible group-focus/tool:visible" style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}>{tool.name}</span>
                </li>
              ))}
            </ul>
          ) : <p className="text-sm text-zinc-400">{pending}</p>}
        </section>
        {links}
      </aside>
      <div className="md:col-span-8 space-y-10">
        {[[labels.overview, overview], [labels.challenge, challenge], [labels.process, process], [labels.results, results]].map(([title, text]) => (
          <section key={title}><h2 className={heading}>{title}</h2>
            <div className="space-y-6">
              {text ? paragraphs(text).flatMap((paragraph, index) =>
                title === labels.challenge && index === 0
                  ? [paragraph, afterFirstChallengeParagraph]
                  : [paragraph]
              ) : <p className="text-sm text-zinc-400">{pending}</p>}
              {title === labels.results && resultsNote && <p role="note" className="text-sm text-zinc-500 leading-relaxed"><strong>{locale === 'es' ? 'Nota:' : 'Note:'}</strong>{' '}{resultsNote}</p>}
            </div>
          </section>
        ))}
      </div>
      {afterResults && <div className="md:col-span-full">{afterResults}</div>}
    </div>
  </div>;
}
