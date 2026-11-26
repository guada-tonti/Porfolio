'use client';

import { useState } from 'react';
import type { Locale } from '@/data/types';
import { ecosystemModels, ecosystemPlatforms } from '@/data/learningEcosystem';

export function EcosystemMap({ locale }: { locale: Locale }) {
  const [selected, setSelected] = useState('flux');
  const es = locale === 'es';
  const model = ecosystemModels.find(item => item.id === selected)!;
  const platforms = ecosystemPlatforms.filter(item => item.models.includes(selected));
  return (
    <figure className="mt-6 border-y border-zinc-200 py-6 text-sm leading-relaxed" style={{ fontFamily: 'Arial, sans-serif' }}>
      <figcaption className="mb-4 text-zinc-700">{es ? 'Elegí un modelo para ver dónde podés usarlo.' : 'Choose a model to see where you can use it.'}</figcaption>
      <div className="flex flex-wrap gap-2" role="group" aria-label={es ? 'Modelos' : 'Models'}>
        {ecosystemModels.filter(item => ['flux', 'veo'].includes(item.id)).map(item => (
          <button key={item.id} type="button" aria-pressed={selected === item.id} onClick={() => setSelected(item.id)}
            className={`min-h-11 rounded-full border px-4 focus-visible:outline-2 focus-visible:outline-offset-2 ${selected === item.id ? 'border-zinc-950 bg-zinc-950 text-white' : 'border-zinc-300 text-zinc-700 hover:border-zinc-600'}`}>
            {item.name}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true" className="mt-6">
        <p className="font-serif text-xl italic text-zinc-950">{model.name} → {platforms.map(item => item.name).join(' · ')}</p>
        <p className="mt-3 text-zinc-600">{es ? 'Cada conexión representa al menos una versión disponible del modelo. La versión y las opciones pueden variar según la plataforma.' : 'Each connection represents at least one available model version. Versions and options can vary by platform.'}</p>
      </div>
    </figure>
  );
}
