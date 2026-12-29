import Image from 'next/image';
import type { Locale } from '@/data/types';

const copy = {
  en: {
    title: 'The challenges',
    intro: 'A fast-moving blockchain company needs flexibility to adapt quickly and pivot on the fly. Without a design system, several challenges hindered scalability, execution speed, and consistency:',
    imageAlt: 'Homer Simpson looking confused while reading instructions.',
    items: [
      { icon: 'slow', title: 'Slow and inconsistent workflows', text: 'Without a single source of truth, decisions like “What color for success?” or “What font size for modal titles?” were made ad hoc, causing inconsistencies and extra workload.' },
      { icon: 'dependency', title: 'Dependency on key individuals', text: 'The lack of standards led to critical reliance on the original designer, making file navigation difficult for collaborators, causing bottlenecks and delays.' },
      { icon: 'quality', title: 'Reduced product quality', text: 'As experimental products launched without design input, lack of UI guidelines affected user experience with poor error handling, legibility issues, and pattern misuse.' },
    ],
  },
  es: {
    title: 'Los desafíos',
    intro: 'Una empresa de blockchain que avanza rápido necesita flexibilidad para adaptarse y cambiar de rumbo sobre la marcha. Sin un sistema de diseño, varios desafíos dificultaban la escalabilidad, la velocidad de ejecución y la consistencia:',
    imageAlt: 'Homero Simpson mirando unas instrucciones con expresión de confusión.',
    items: [
      { icon: 'slow', title: 'Flujos de trabajo lentos e inconsistentes', text: 'Sin una fuente única de verdad, decisiones como «¿Qué color usamos para indicar éxito?» o «¿Qué tamaño de letra llevan los títulos de los modales?» se tomaban sobre la marcha, generando inconsistencias y trabajo extra.' },
      { icon: 'dependency', title: 'Dependencia de personas clave', text: 'La falta de estándares generaba una fuerte dependencia de quien había creado el diseño. A los colaboradores les costaba orientarse en los archivos, lo que provocaba cuellos de botella y demoras.' },
      { icon: 'quality', title: 'Menor calidad del producto', text: 'Cuando se lanzaban productos experimentales sin participación de diseño, la falta de guías de interfaz afectaba la experiencia de uso: manejo deficiente de errores, problemas de legibilidad y uso incorrecto de patrones.' },
    ],
  },
};

export function DesignSystemChallenges({ locale }: { locale: Locale }) {
  const content = copy[locale];
  return <section aria-labelledby="design-system-challenges" className="py-10 md:py-14" style={{ color: 'var(--lab-secondary, #3f3f46)' }}>
    <div className="grid items-start gap-6 md:grid-cols-[minmax(0,1fr)_170px] md:gap-16">
      <div className="max-w-2xl">
        <h2 id="design-system-challenges" className="mb-4 text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--lab-muted, #71717a)' }}>{content.title}</h2>
        <p className="text-sm leading-relaxed">{content.intro}</p>
      </div>
      <Image src="/images/projects/poap-design-system/challenges-homer.webp" alt={content.imageAlt}
        width={424} height={260} sizes="170px" className="h-auto w-[170px] overflow-hidden rounded-xl md:justify-self-end" />
    </div>
    <ul className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-10">
      {content.items.map(item => <li key={item.icon}>
        <Image src={`/images/projects/poap-design-system/challenge-${item.icon}.webp`} alt="" width={80} height={80} sizes="40px" className="mb-4 size-10 rounded-md" />
        <h3 className="mb-2 text-sm font-semibold leading-snug" style={{ color: 'var(--lab-text, #18181b)' }}>{item.title}</h3>
        <p className="text-sm leading-relaxed">{item.text}</p>
      </li>)}
    </ul>
  </section>;
}
