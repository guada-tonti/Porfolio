import { DevelopmentSurface } from '@/components/hero-lab/DevelopmentSurface';
import { VersionSelector } from '@/components/hero-lab/VersionSelector';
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
      <Header currentLocale={currentLocale} experimentalControl={process.env.NODE_ENV === 'development' ? <VersionSelector locale={currentLocale} /> : undefined} />
      <main className="flex-1 w-full"><PageBackground><PageEntrance>{children}</PageEntrance></PageBackground></main>
      <Footer currentLocale={currentLocale} />
    </>
  );
  return process.env.NODE_ENV === 'development'
    ? <DevelopmentSurface locale={currentLocale}>{content}</DevelopmentSurface>
    : <div className="min-h-screen flex flex-col bg-white text-zinc-900 selection:bg-zinc-200">{content}</div>;
}
