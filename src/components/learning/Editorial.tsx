import Link from 'next/link';
import './Editorial.css';
import type { Locale } from '@/data/types';
import type { learningPaths } from '@/data/learning';

export function LearningHeader({ title, subtitle, eyebrow, article = false }: { title: string; subtitle?: string; eyebrow?: string; article?: boolean }) {
  return (
    <header className="mb-10 border-b border-zinc-200 pb-8">
      {eyebrow && <p className="mb-3 font-mono text-[11px] uppercase tracking-widest text-zinc-600">{eyebrow}</p>}
      <h1 className={`text-3xl font-black tracking-tight text-zinc-950 ${article ? "md:text-[40px]" : "md:text-5xl"}`}>{title}</h1>
      {subtitle && <p className="mt-4 font-serif text-xl text-zinc-600 italic md:text-2xl">{subtitle}</p>}
    </header>
  );
}

export function LearningArticleList({ path, locale }: { path: (typeof learningPaths)[number]; locale: Locale }) {
  const rowClass = 'grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-3 text-sm';
  const statusClass = 'text-right font-mono text-xs text-zinc-600';
  return (
    <ol className="divide-y divide-zinc-200 border-y border-zinc-200">
      {path.articles.map(article => (
        <li key={article.slug}>
          {article.status === 'published' ? (
            <Link href={`/${locale}/learning/${path.slug}/${article.slug}`}
              className={`${rowClass} learning-article-row hover:bg-zinc-100/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-zinc-500`}>
              <span className="learning-article-copy">
                <span className="block">{article.title[locale]}</span>
                <span className="mt-0.5 block text-xs leading-snug text-zinc-500">{article.summary[locale]}</span>
              </span>
              <span className={statusClass} aria-hidden="true">→</span>
            </Link>
          ) : (
            <div className={rowClass}>
              <span>
                <span className="block">{article.title[locale]}</span>
                <span className="mt-0.5 block text-xs leading-snug text-zinc-500">{article.summary[locale]}</span>
              </span>
              <span className={statusClass}>{locale === 'es' ? 'Próximamente' : 'Coming soon'}</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
