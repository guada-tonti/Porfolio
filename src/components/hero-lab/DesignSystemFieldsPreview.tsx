'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import type { Locale } from '@/data/types';

const examples = [
  { id: '1', width: 926, es: 'Configuración de un campo del sistema de diseño de POAP en Figma.', en: 'Configuring a POAP design system field in Figma.' },
  { id: '2', width: 1017, es: 'Variantes y estados de un campo del sistema de diseño de POAP en Figma.', en: 'POAP design system field variants and states in Figma.' },
];

// Browsers can share the animation clock of a cached GIF across img elements.
// A fresh object URL starts each preview at frame one while the original file
// stays in the HTTP cache, without downloading a cache-busted URL on every visit.
function FieldExample({ example, locale, onReady }: { example: typeof examples[number]; locale: Locale; onReady: () => void }) {
  const [source, setSource] = useState<string | null>(null);
  const original = `/images/projects/behance-test/poap-design-system/animation-12-${example.id}.gif`;
  useEffect(() => {
    let disposed = false;
    let objectUrl: string | undefined;
    void fetch(original, { cache: 'force-cache' })
      .then(response => {
        if (!response.ok) throw new Error('Preview unavailable');
        return response.blob();
      })
      .then(blob => {
        if (disposed) return;
        objectUrl = URL.createObjectURL(blob);
        setSource(objectUrl);
      })
      .catch(() => { if (!disposed) setSource(original); });
    return () => {
      disposed = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [original]);

  return <picture className="block h-full min-h-0 min-w-0">
    <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/projects/behance-test/poap-design-system/fields-preview-${example.id}.webp`} />
    {source && <Image src={source} alt={example[locale]} width={example.width} height={632} unoptimized loading="eager"
      onLoad={onReady} className="h-full w-full object-contain" />}
  </picture>;
}

export function DesignSystemFieldsPreview({ locale, onReady }: { locale: Locale; onReady: () => void }) {
  return <div className="absolute inset-0 grid grid-cols-2 items-center gap-3 bg-[#f1ecfa] p-3 md:gap-6 md:p-6">
    {examples.map(example => <FieldExample key={example.id} example={example} locale={locale} onReady={onReady} />)}
  </div>;
}
