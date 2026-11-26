import { ChevronDown } from 'lucide-react';
import type { Locale } from '@/data/types';
import { learningPaths } from '@/data/learning';
import { LearningHeader, LearningArticleList } from '@/components/learning/Editorial';

export const metadata = { title: 'Learning Journal' };

export default async function LearningPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const es = locale === 'es';
  return (
    <article className="w-full max-w-4xl mx-auto px-6 md:px-12 pt-6 pb-12 md:py-20">
      <LearningHeader title="Learning Journal" subtitle={es ? 'Ordenando el caos de lo que voy aprendiendo' : 'Making sense of the things I’m learning.'} />
      <p className="text-base leading-relaxed text-zinc-700">
        {es ? 'Una colección de conceptos, explicaciones visuales y apuntes ordenados. Un intento de transformar conceptos complejos en ideas más fáciles de entender. Para mi propio proceso de aprendizaje y para quien le resulte útil.' : 'A collection of concepts, visual explanations, and organized notes. An attempt to make complex ideas easier to understand. For my own learning and for anyone who finds it useful.'}
      </p>
      {learningPaths.map(path => (
        <section className="mt-14" key={path.slug}>
          <details open className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500 [&::-webkit-details-marker]:hidden">
              <h2 className="text-2xl font-bold tracking-tight text-zinc-950">{path.title[locale]}</h2>
              <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-zinc-500 group-open:rotate-180 group-hover:text-zinc-800 motion-safe:transition-transform" />
            </summary>
            <div className="mt-5">
              <LearningArticleList path={path} locale={locale} />
            </div>
          </details>
        </section>
      ))}
    </article>
  );
}
