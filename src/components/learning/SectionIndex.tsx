'use client';

import { useEffect, useState } from 'react';

export function SectionIndex({ sections, label }: { sections: { id: string; title: string }[]; label: string }) {
  const [active, setActive] = useState(sections[0]?.id);
  useEffect(() => {
    const update = () => {
      const current = sections.findLast(section => (document.getElementById(section.id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.3);
      setActive((current ?? sections[0])?.id);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [sections]);

  const links = (
    <ul className="space-y-2 text-[11px] font-normal leading-snug">
      {sections.map(section => (
        <li key={section.id}>
          <a href={`#${section.id}`} aria-current={active === section.id ? 'location' : undefined}
            className={active === section.id ? 'text-zinc-950 underline underline-offset-4' : 'text-zinc-700 hover:text-black hover:underline'}>
            {section.title}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <aside className="xl:sticky xl:top-28">
      <nav aria-label={label} className="hidden xl:block">
        {links}
      </nav>
      <details className="border-b border-zinc-200 pb-4 xl:hidden">
        <summary className="cursor-pointer font-mono text-[9px] uppercase tracking-wider text-zinc-600">{label}</summary>
        <nav aria-label={label} className="pt-4">{links}</nav>
      </details>
    </aside>
  );
}
