import type { Locale } from '@/data/types';
import './EditionLinks.css';

export function EditionLinks({ current, locale }: { current: 'v1' | 'v2'; locale: Locale }) {
  const es = locale === 'es';
  return <nav className="portfolio-editions" aria-label={es ? 'Versiones locales del portfolio' : 'Local portfolio versions'}>
    {(['v1', 'v2'] as const).map((edition, index) => <a
      key={edition}
      href={`http://localhost:${index === 0 ? 3000 : 3001}/${locale}`}
      aria-current={current === edition ? 'true' : undefined}
      aria-label={edition === 'v1' ? (es ? 'Abrir V1 estable' : 'Open stable V1') : (es ? 'Abrir V2 experimental' : 'Open experimental V2')}
      title={edition === 'v1' ? (es ? 'V1: versión estable' : 'V1: stable version') : (es ? 'V2: versión experimental' : 'V2: experimental version')}
    >{edition.toUpperCase()}</a>)}
  </nav>;
}
