import type { Locale } from '@/data/types';
import { ecosystemModels, ecosystemPlatforms, controlLevels } from '@/data/learningEcosystem';
import { EcosystemMap } from './EcosystemMap';

export function EcosystemVisual({ kind, locale }: { kind: 'models' | 'platforms' | 'control' | 'connections'; locale: Locale }) {
  if (kind === 'connections') return <EcosystemMap locale={locale} />;
  if (kind === 'control') return (
    <ol className="mt-6 grid gap-6 border-y border-zinc-200 py-6 sm:grid-cols-3 text-sm leading-relaxed" style={{ fontFamily: 'Arial, sans-serif' }}>
      {controlLevels.map(level => <li key={level.en}>
        <h3 className="font-semibold text-zinc-950">{level[locale]}</h3>
        <p className="mt-2 text-zinc-600">{level.description[locale]}</p>
        <p className="mt-3 font-mono text-xs text-zinc-500">{level.examples}</p>
      </li>)}
    </ol>
  );
  const items = kind === 'models' ? ecosystemModels : ecosystemPlatforms;
  return (
    <ul className="mt-6 divide-y divide-zinc-200 border-y border-zinc-200 text-sm leading-relaxed" style={{ fontFamily: 'Arial, sans-serif' }}>
      {items.map(item => <li key={item.id} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr] sm:gap-5">
        <a href={item.url} target="_blank" rel="noreferrer" className="text-zinc-950 underline decoration-zinc-300 underline-offset-4">{item.name}</a>
        <span className="text-zinc-600">{item.description[locale]}</span>
      </li>)}
    </ul>
  );
}
