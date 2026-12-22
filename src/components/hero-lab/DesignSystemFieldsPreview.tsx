'use client';

import Image from 'next/image';
import type { Locale } from '@/data/types';

const examples = [
  { id: '1', width: 926, es: 'Configuración de un campo del sistema de diseño de POAP en Figma.', en: 'Configuring a POAP design system field in Figma.' },
  { id: '2', width: 1017, es: 'Variantes y estados de un campo del sistema de diseño de POAP en Figma.', en: 'POAP design system field variants and states in Figma.' },
];

export function DesignSystemFieldsPreview({ locale, onReady }: { locale: Locale; onReady: () => void }) {
  return <div className="absolute inset-0 grid grid-cols-2 items-center gap-3 bg-[#f1ecfa] p-3 md:gap-6 md:p-6">
    {examples.map(example => <picture key={example.id} className="block h-full min-h-0 min-w-0">
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/projects/behance-test/poap-design-system/fields-preview-${example.id}.webp`} />
      <Image src={`/images/projects/behance-test/poap-design-system/animation-12-${example.id}.gif`}
        alt={example[locale]} width={example.width} height={632} unoptimized loading="eager"
        onLoad={onReady} className="h-full w-full object-contain" />
    </picture>)}
  </div>;
}
