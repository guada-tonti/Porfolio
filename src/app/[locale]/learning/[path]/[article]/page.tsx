import { DevelopmentToolsGuide } from '@/components/learning/DevelopmentToolsGuide';
import { ProjectExplorer } from '@/components/learning/ProjectExplorer';
import { SoftwareDiagram } from '@/components/learning/SoftwareDiagram';
import { IllustratedParagraphs } from '@/components/learning/IllustratedParagraphs';
import Image from 'next/image';
import { ArrowLeft, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Locale } from '@/data/types';
import { learningPaths } from '@/data/learning';
import { LearningHeader } from '@/components/learning/Editorial';
import { SectionIndex } from '@/components/learning/SectionIndex';
import { ModelFamilies } from '@/components/learning/ModelFamilies';
import { ArticleVisual } from '@/components/learning/ArticleVisual';
import { PromptBlock } from '@/components/learning/PromptBlock';

type Props = { params: Promise<{ locale: Locale; path: string; article: string }> };

export function generateStaticParams() {
  return learningPaths.flatMap(path => path.articles
    .filter(article => article.status === 'published')
    .map(article => ({ path: path.slug, article: article.slug })));
}

export async function generateMetadata({ params }: Props) {
  const { locale, path, article } = await params;
  const entry = learningPaths.find(item => item.slug === path)?.articles.find(item => item.slug === article);
  return { title: entry?.status === 'published' ? entry.title[locale] : 'Learning Journal' };
}

export default async function LearningArticlePage({ params }: Props) {
  const { locale, path, article } = await params;
  const parent = learningPaths.find(item => item.slug === path);
  const entry = parent?.articles.find(item => item.slug === article);
  if (!parent || entry?.status !== 'published') notFound();

  const es = locale === 'es';
  return (
    <article className="relative w-full">
      <Link href={`/${locale}/learning`} className="fixed z-40 top-[calc(var(--site-header-bottom,72px)_+_4px)] left-3 md:top-[calc(var(--site-header-bottom,96px)_+_32px)] md:left-[max(48px,calc((100vw_-_1280px)/2_+_48px))] md:z-40 inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-xl px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-zinc-600 hover:text-black hover:bg-white/95 mb-0 md:mb-10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500">
        <ArrowLeft aria-hidden="true" className="size-3.5 shrink-0" />
        BACK
      </Link>
      <div className="w-full max-w-4xl mx-auto px-6 md:px-12 pt-6 pb-12 md:py-20">
      <div className="pt-14 md:pt-0">
      <LearningHeader article title={entry.title[locale]} eyebrow={parent.title[locale]} />
      <div className="mb-8 xl:hidden">
        <SectionIndex label={es ? 'En este artículo' : 'In this article'} sections={entry.sections.map(section => ({ id: section.id, title: section.title[locale] }))} />
      </div>
        <div className="space-y-12 text-base leading-relaxed text-zinc-700">
          {entry.sections.map(section => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-32">
              <h2 id={`${section.id}-title`} className="mb-4 text-lg font-bold leading-snug text-zinc-700" style={{ fontFamily: 'Arial, sans-serif' }}>{section.title[locale]}</h2>
              {section.projectExplorer && <ProjectExplorer locale={locale} />}
              <div className="space-y-4 text-sm leading-relaxed text-zinc-700" style={{ fontFamily: 'Arial, sans-serif' }}>
                {section.illustratedGroups ? <IllustratedParagraphs section={section} locale={locale} /> : section.paragraphs[locale].map((paragraph, index) => (
                  <div key={paragraph}>
                    {index === 0 && section.paragraphHeading && <p><strong>{section.paragraphHeading[locale]}</strong></p>}
                    {section.paragraphHeadings?.[locale][String(index)] && <p><strong>{section.paragraphHeadings[locale][String(index)]}</strong></p>}
                    {section.paragraphLists?.[locale]?.[String(index)] ? (
                      <details className="group/hardware">
                        <summary className="cursor-pointer list-none rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500 [&::-webkit-details-marker]:hidden">
                          {paragraph.split(/(\*\*.*?\*\*)/g).map((part, partIndex) => part.startsWith('**') && part.endsWith('**')
                            ? <strong key={partIndex}>{part.slice(2, -2)}</strong>
                            : part)}
                          <ChevronDown aria-hidden="true" className="ml-2 inline-block size-3.5 align-middle text-zinc-400 group-open/hardware:rotate-180 motion-safe:transition-transform" />
                        </summary>
                        <ul className="mt-4 list-disc space-y-2 pl-5">
                          {section.paragraphLists[locale]![String(index)].map(item => (
                            <li key={item.label}>
                              <strong>{item.label}</strong> {item.text}{item.emphasis && <><strong>{item.emphasis}</strong>.</>}
                              {item.image && <Image src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} sizes="(max-width: 768px) calc(100vw - 68px), 780px" className="my-5 h-auto w-full" />}
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : (
                      <p>{section.emphasizedParagraphs?.[locale]?.includes(index)
                        ? paragraph.split(/(\*\*.*?\*\*)/g).map((part, partIndex) => part.startsWith('**') && part.endsWith('**')
                          ? <strong key={partIndex}>{part.slice(2, -2)}</strong>
                          : part)
                        : paragraph.replaceAll('**', '')}</p>
                    )}
                    {section.paragraphImages?.[String(index)] && <Image
                      src={section.paragraphImages[String(index)].src}
                      alt={section.paragraphImages[String(index)].alt[locale]}
                      width={section.paragraphImages[String(index)].width}
                      height={section.paragraphImages[String(index)].height}
                      sizes="(max-width: 768px) calc(100vw - 48px), 800px"
                      className="mt-5 h-auto w-full"
                    />}
                  </div>
                ))}
              </div>
              {section.developmentGuide && <DevelopmentToolsGuide kind={section.developmentGuide} locale={locale} />}
              {section.softwareDiagram && <SoftwareDiagram kind={section.softwareDiagram} locale={locale} />}
              {section.references && (
                <details className="mt-5 text-xs leading-relaxed text-zinc-500" style={{ fontFamily: 'Arial, sans-serif' }}>
                  <summary className="cursor-pointer underline underline-offset-4">{es ? 'Fuentes de esta sección' : 'Section sources'}</summary>
                  <ul className="mt-3 space-y-2">
                    {section.references.map(reference => (
                      <li key={reference.url}><a className="underline underline-offset-4" href={reference.url} target="_blank" rel="noopener noreferrer">{reference.title[locale]}</a></li>
                    ))}
                  </ul>
                </details>
              )}
              {section.workflow && (
                <div className="space-y-6 text-sm leading-relaxed text-zinc-700" style={{ fontFamily: 'Arial, sans-serif' }}>
                  <p className="text-xs text-zinc-500">{es ? 'Herramientas' : 'Tools'}: {section.workflow.tools}</p>
                  {section.workflow.steps.map((step, index) => (
                    <div key={index} className="space-y-4">
                      <p>{step.instruction[locale]}</p>
                      {step.image && <Image src={step.image.src} alt={step.image.alt[locale]} width={step.image.width} height={step.image.height} sizes="(max-width: 768px) calc(100vw - 48px), 384px" className="h-auto w-full max-w-sm rounded-lg border border-zinc-200" />}
                      {step.afterImage && <p>{step.afterImage[locale]}</p>}
                      <PromptBlock prompt={step.prompt[locale]} locale={locale} />
                    </div>
                  ))}
                </div>
              )}
              {section.modelGroups && <ModelFamilies section={section} locale={locale} />}
              {section.visual && !section.modelGroups && <ArticleVisual visual={section.visual} locale={locale} />}
            </section>
          ))}
        </div>
      </div>
      </div>
      <div className="absolute inset-y-0 left-[calc(50%_+_448px)] hidden w-[calc((100%_-_896px)/2)] pt-52 pr-6 xl:block">
        <SectionIndex label={es ? 'En este artículo' : 'In this article'} sections={entry.sections.map(section => ({ id: section.id, title: section.title[locale] }))} />
      </div>
    </article>
  );
}
