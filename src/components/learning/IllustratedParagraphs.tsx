import Image from 'next/image';
import type { LearningSection } from '@/data/learning';
import type { Locale } from '@/data/types';

function Paragraph({ text, item = false }: { text: string; item?: boolean }) {
  const heading = item ? text.match(/^\*\*([\s\S]*?)\*\*\s*([\s\S]*)$/) : null;
  if (heading) {
    return <div>
      <p className="text-sm font-bold leading-relaxed text-zinc-700">{heading[1]}</p>
      <p className="text-sm leading-relaxed" style={{ fontFamily: 'Arial, sans-serif' }}>{heading[2]}</p>
    </div>;
  }
  return <p className={item ? 'text-sm leading-relaxed' : undefined} style={item ? { fontFamily: 'Arial, sans-serif' } : undefined}>{text}</p>;
}

export function IllustratedParagraphs({ section, locale }: { section: LearningSection; locale: Locale }) {
  const paragraphs = section.paragraphs[locale];
  const groups = section.illustratedGroups ?? [];
  return (
    <div className="space-y-8">
      {paragraphs.slice(0, groups[0]?.start ?? paragraphs.length).map(text => <Paragraph key={text} text={text} />)}
      {groups.map(group => (
        <div key={group.image.src} className="grid items-start gap-y-3 gap-x-6 sm:grid-cols-[176px_minmax(0,1fr)]">
          <div className="w-[136px] justify-self-start overflow-hidden pt-1 sm:w-44">
            <Image src={group.image.src} alt={group.image.alt[locale]} width={group.image.width} height={group.image.height}
              sizes="(max-width: 640px) 148px, 192px" className="h-auto w-[109%] max-w-none"
              style={{ marginLeft: '-4.5%', marginTop: `-${(group.cropTopPercent ?? 0) * 1.09}%`, marginBottom: `-${(group.cropBottomPercent ?? 0) * 1.09}%` }} />
          </div>
          <div className="space-y-4">
            {paragraphs.slice(group.start, group.end).map(text => <Paragraph key={text} text={text} item />)}
          </div>
        </div>
      ))}
    </div>
  );
}
