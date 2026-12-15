import { ExperimentalSurface } from '@/components/hero-lab/ExperimentalSurface';
import { EditionLinks } from '@/components/portfolio-editions/EditionLinks';
import { HideDevIndicator } from '@/components/development/HideDevIndicator';
import React from 'react';
import { PageBackground } from '@/components/page-background/PageBackground';
import { PageEntrance } from '@/components/motion/PageEntrance';
import { notFound } from 'next/navigation';
import { Header } from '@/components/header/Header';
import { Footer } from '@/components/footer/Footer';
import { Locale } from '@/data/types';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return [{ locale: 'en' }, { locale: 'es' }];
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (locale !== 'en' && locale !== 'es') {
    notFound();
  }

  const currentLocale = locale as Locale;

  const content = (
    <>
      {process.env.NODE_ENV === 'development' && <HideDevIndicator />}
      <Header currentLocale={currentLocale} localEditionControl={process.env.NODE_ENV === 'development' ? <EditionLinks current="v2" locale={currentLocale} /> : undefined} />
      <main className="flex-1 w-full"><PageBackground><PageEntrance>{children}</PageEntrance></PageBackground></main>
      <Footer currentLocale={currentLocale} />
    </>
  );
  return <ExperimentalSurface locale={currentLocale}>{content}</ExperimentalSurface>;
}
