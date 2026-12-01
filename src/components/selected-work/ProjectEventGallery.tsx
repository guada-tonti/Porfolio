import Image from 'next/image';
import type { CatalogProject } from '@/data/catalog';
import type { Locale } from '@/data/types';

export function ProjectEventGallery({ media, locale }: { media: NonNullable<CatalogProject['eventMedia']>; locale: Locale }) {
  const es = locale === 'es';
  return (
    <section className="mb-14 mt-12" aria-labelledby="event-gallery-title">
      <h2 id="event-gallery-title" className="mb-6 text-xs font-mono tracking-wider text-zinc-400 uppercase">
        {es ? 'En el evento' : 'At the event'}
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {media.photos.map(photo => (
          <figure key={photo.src}>
            <Image src={photo.src} width={photo.width} height={photo.height} alt={photo.alt[locale]}
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 30vw, 100vw" className="h-auto w-full rounded-sm" />
          </figure>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 items-start gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {media.videos.map((video, index) => (
          <figure key={video.src}>
            <video controls playsInline preload="none" poster={video.poster} width={video.width} height={video.height}
              aria-label={video.alt[locale]} className="h-auto w-full rounded-sm bg-zinc-950">
              <source src={video.src} type="video/mp4" />
              <a href={video.src}>{es ? 'Descargar video' : 'Download video'}</a>
            </video>
            <figcaption className="mt-2 text-xs text-zinc-400">{es ? `Video del evento ${index + 1}` : `Event video ${index + 1}`}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
