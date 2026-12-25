import { ChevronDown } from 'lucide-react';
import type { LearningSection } from '@/data/learning';
import type { Locale } from '@/data/types';
import { ecosystemModels } from '@/data/learningEcosystem';
import { topazModelGroups } from '@/data/learningTopaz';

type Version = { name: string; description: { es: string; en: string }; url: string };
type Family = { name: string; description: string; versions: Version[]; versioned: boolean };
type Group = { title: string; families: Family[] };

export function ModelFamilies({ section, locale }: { section: LearningSection; locale: Locale }) {
  const es = locale === 'es';
  const developers: { name: string; groups: Group[] }[] = [{
    name: 'Google',
    groups: (section.modelGroups ?? []).map(group => {
      const families: Family[] = [];
      for (const version of group.items) {
        const name = version.name.startsWith('Nano Banana') ? 'Nano Banana'
          : version.name.startsWith('Gemini Omni') ? 'Gemini Omni'
          : version.name.startsWith('Gemini 3.8 Audio') ? 'Gemini Audio'
          : version.name.replace(/\s\d.*$/, '');
        let family = families.find(item => item.name === name);
        if (!family) {
          const descriptions: Record<string, string> = es ? {
            'Nano Banana': 'Generación y edición de imágenes a partir de instrucciones y referencias.',
            'Gemini Omni': 'Generación de video combinando referencias de distintos tipos de contenido.',
            'Gemini Audio': 'Modelos para conversar por voz y convertir texto en audio.',
            Gemini: 'Modelos generalistas para escribir, programar y comprender información multimodal.',
            Veo: 'Generación de video con audio y controles creativos.',
            Imagen: 'Modelos especializados en generación de imágenes.',
            Lyria: 'Generación de música y audio musical.',
            Genie: 'Generación y exploración de mundos interactivos.',
          } : {
            'Nano Banana': 'Generate and edit images using instructions and references.',
            'Gemini Omni': 'Generate video using references across different types of content.',
            'Gemini Audio': 'Models for voice conversations and text-to-speech.',
            Gemini: 'General-purpose models for writing, coding and multimodal understanding.',
            Veo: 'Video generation with audio and creative controls.',
            Imagen: 'Models focused on image generation.',
            Lyria: 'Music and musical audio generation.',
            Genie: 'Generate and explore interactive worlds.',
          };
          family = { name, description: descriptions[name] ?? version.description[locale], versions: [], versioned: true };
          families.push(family);
        }
        family.versions.push(version);
      }
      return { title: group.title[locale], families };
    }),
  }];
  const metadata: Record<string, [string, string, string]> = {
    gpt: ['OpenAI', 'Texto y audio', 'Text and audio'],
    flux: ['Black Forest Labs', 'Imágenes', 'Images'],
    kling: ['Kuaishou', 'Video', 'Video'],
    seedance: ['ByteDance', 'Video', 'Video'],
    wan: ['Alibaba', 'Video', 'Video'],
    krea: ['Krea', 'Imágenes', 'Images'],
    ltx: ['Lightricks', 'Video', 'Video'],
    minimax: ['MiniMax', 'Video', 'Video'],
  };
  for (const model of ecosystemModels) {
    const meta = metadata[model.id];
    if (!meta) continue;
    developers.push({ name: meta[0], groups: [{ title: meta[es ? 1 : 2], families: [{
      name: model.name,
      description: model.description[locale],
      versions: [{ name: model.id === 'flux' ? 'FLUX.1 schnell' : model.id === 'krea' ? 'Krea 1' : model.name, description: model.description, url: model.url }],
      versioned: model.id === 'flux' || model.id === 'krea',
    }] }] });
  }
  developers.push({ name: 'Topaz', groups: topazModelGroups.map(group => ({ title: group.title[locale], families: group.families.map(family => ({ ...family, description: family.description[locale] })) })) });
  const otherDevelopers = developers.filter(developer => developer.name !== 'Google' && developer.name !== 'OpenAI' && developer.name !== 'Topaz');
  const displayGroups = [
    ...developers.filter(developer => developer.name === 'Google' || developer.name === 'OpenAI' || developer.name === 'Topaz'),
    { name: 'other', groups: otherDevelopers.flatMap(developer => developer.groups) },
  ];
  const shortDescriptions: Record<string, string> = es ? {
    'Nano Banana': 'Generar y editar imágenes.', 'Gemini Omni': 'Crear video con referencias mixtas.',
    'Gemini Audio': 'Conversar y generar voz.', Gemini: 'Escribir, programar y razonar.',
    Veo: 'Crear video con audio.', Imagen: 'Generar imágenes.', Lyria: 'Crear música.', Genie: 'Crear mundos interactivos.',
    GPT: 'Texto y audio según el modelo.', FLUX: 'Generar imágenes.', Kling: 'Generar video.', Seedance: 'Video desde texto o imágenes.',
    Wan: 'Generar video.', Krea: 'Generar imágenes.', LTX: 'Generar video.', 'MiniMax / Hailuo': 'Video desde texto o imágenes.',
  } : {
    'Nano Banana': 'Generate and edit images.', 'Gemini Omni': 'Create video from mixed references.',
    'Gemini Audio': 'Voice conversations and speech.', Gemini: 'Write, code and reason.',
    Veo: 'Create video with audio.', Imagen: 'Generate images.', Lyria: 'Create music.', Genie: 'Create interactive worlds.',
    GPT: 'Text and audio, depending on model.', FLUX: 'Generate images.', Kling: 'Generate video.', Seedance: 'Video from text or images.',
    Wan: 'Generate video.', Krea: 'Generate images.', LTX: 'Generate video.', 'MiniMax / Hailuo': 'Video from text or images.',
  };
  const contentType = (title: string) => title === 'Texto, código y comprensión multimodal' ? 'Texto y código'
    : title === 'Text, code and multimodal understanding' ? 'Text and code'
    : title === 'Mundos interactivos' ? 'Mundos' : title === 'Interactive worlds' ? 'Worlds' : title;
  return (
    <div className="mt-6 space-y-8 text-sm leading-relaxed text-zinc-700" style={{ fontFamily: 'Arial, sans-serif' }}>
      {displayGroups.map(developer => (
        <div key={developer.name}>
          {developer.name === 'OpenAI' && (
            <div className="mb-4">
              <p><strong>{es ? 'Modelos de Open AI' : 'OpenAI models'}</strong></p>
              <p>{es ? 'OpenAI desarrolla familias de modelos como GPT para trabajar con texto y otros tipos de contenido. Sus capacidades y usos dependen de la versión elegida.' : 'OpenAI develops model families such as GPT for working with text and other types of content. Capabilities and use cases vary by version.'}</p>
            </div>
          )}
          {developer.name === 'Topaz' && (
            <div className="mb-4">
              <p><strong>{es ? 'Modelos de Topaz' : 'Topaz models'}</strong></p>
              <p>{es ? 'Topaz desarrolla modelos para mejorar material existente. Algunos usan IA generativa para reconstruir o incorporar detalle. Estas son algunas de sus familias, versiones y variantes; la disponibilidad local o en la nube depende de la aplicación.' : 'Topaz develops models for enhancing existing material. Some use generative AI to reconstruct or add detail. These are selected families, versions and variants; local or cloud availability depends on the app.'}</p>
            </div>
          )}
          {developer.name === 'other' && <p className="mb-4"><strong>{es ? 'Otros modelos' : 'Other models'}</strong></p>}
          <div className="overflow-x-auto">
            <div className="min-w-[680px] divide-y divide-zinc-200 border-y border-zinc-200">
              {developer.groups.flatMap(group => group.families.map(family => (
                <details key={family.name} className="group py-3">
                  <summary className="grid cursor-pointer list-none grid-cols-[7.5rem_15rem_minmax(0,1fr)] items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-500 [&::-webkit-details-marker]:hidden">
                    <span className="whitespace-nowrap text-zinc-500">{contentType(group.title)}</span>
                    <span className="flex items-center gap-3 whitespace-nowrap">
                      <span className="text-zinc-950">{family.name}</span>
                      <span className="flex items-center gap-1 text-xs text-zinc-500"><span>{family.versioned ? (es ? 'Versiones' : 'Versions') : (es ? 'Detalles' : 'Details')}</span><ChevronDown aria-hidden="true" size={14} className="transition-transform group-open:rotate-180" /></span>
                    </span>
                    <span className="whitespace-nowrap">{shortDescriptions[family.name] ?? family.description}</span>
                  </summary>
                  <div className="mt-4 ml-[8.25rem] space-y-3 border-l border-zinc-200 pl-4">
                    {!family.versioned && <p className="text-xs text-zinc-500">{es ? 'La lista actual incluye esta familia, sin un desglose de versiones.' : 'The current list includes this family without a version breakdown.'}</p>}
                    {family.versions.map(version => <div key={version.name}>
                      <a href={version.url} target="_blank" rel="noreferrer" className="font-semibold text-zinc-950 underline decoration-zinc-300 underline-offset-4">{version.name}</a>
                      <p>{version.description[locale]}</p>
                    </div>)}
                  </div>
                </details>
              )))}
            </div>
          </div>
          {developer.name === 'other' && (
            <div className="mt-6">
            <p><strong>{es ? 'Dónde encontrar modelos' : 'Where to find models'}</strong></p>
            <p>
              {es ? 'El ecosistema cambia todo el tiempo: hay miles de modelos y variantes, y aparecen nuevas opciones constantemente. No hace falta conocerlos todos. Para explorar más modelos y descubrir qué puede hacer cada uno, un lugar útil para empezar es ' : 'The ecosystem is constantly changing, with thousands of models and variants and new options appearing all the time. You don’t need to know them all. A useful place to explore more models and see what they can do is '}
              <a href="https://fal.ai/explore/search" target="_blank" rel="noreferrer" className="underline decoration-zinc-300 underline-offset-4">{es ? 'el catálogo de fal.ai' : 'the fal.ai catalog'}</a>.
            </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
