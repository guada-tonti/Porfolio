import type { Locale } from '@/data/types';
export type LabProject = { id: string; slug: string; title: string; year: string; description: string; image: string; category: string };
export type LabProps = { locale: Locale; projects: LabProject[] };
