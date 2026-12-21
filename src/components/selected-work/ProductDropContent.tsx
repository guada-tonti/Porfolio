import Image from 'next/image';
import type { Locale } from '@/data/types';
import { productDropAssets as assets } from '@/data/productDropAssets';

const eras = ['Cruiser 50', 'Orbit 60', 'Groove 70', 'Volt 80', 'Rebel 90', 'Cyber 00'];
const spriteNames = ['cruiser', 'orbit', 'groove', 'volt', 'rebel', 'cyber'] as const;
type AssetName = keyof typeof assets;

function Visual({ name, caption, small = false }: { name: AssetName; caption: string; small?: boolean }) {
  const asset = assets[name];
  return <figure className="min-w-0">
    <Image src={asset.src} width={asset.width} height={asset.height} alt={caption}
      sizes={small ? '(min-width: 768px) 290px, 50vw' : '(min-width: 1024px) 928px, 100vw'}
      className="h-auto w-full" />
    <figcaption className="mt-2 text-xs leading-relaxed text-zinc-500">{caption}</figcaption>
  </figure>;
}

export function ProductDropLinks({ locale }: { locale: Locale }) {
  const es = locale === 'es';
  return <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
    {[
      { href: 'https://guada-tonti.github.io/ProductDrop/', label: es ? 'Ver proyecto en vivo' : 'View live project' },
      { href: 'https://github.com/guada-tonti/ProductDrop', label: es ? 'Ver código en GitHub' : 'View code on GitHub' },
    ].map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-zinc-500 focus-visible:outline-2 focus-visible:outline-offset-4">{link.label} ↗</a>)}
  </div>;
}

export function ProductDropContent({ locale }: { locale: Locale }) {
  const es = locale === 'es';
  const heading = 'mb-3 text-xs font-mono uppercase tracking-wider text-zinc-400';
  const paragraph = 'mb-6 max-w-3xl text-sm leading-relaxed text-zinc-700';
  return <div className="mb-14 space-y-14">
    <section aria-labelledby="product-drop-brand">
      <h2 id="product-drop-brand" className={heading}>{es ? 'Marca ficticia y colección' : 'Fictional brand and collection'}</h2>
      <p className={paragraph}>{es ? 'Para este proyecto de exploración experimental usé una marca ficticia. Cuando era chiquita me gustaba dibujar diseños de zapatillas inventados, así que reconecté con eso. Pensé en la cultura a través del paso del tiempo como concepto y trabajé con herramientas de IA generativa para diseñar los modelos. Un modelo por década, de los 50 a los 2000.' : 'I used a fictional brand for this experimental exploration. As a child, I loved sketching sneakers I had invented, so this project was a way to reconnect with that. I chose culture through the passage of time as the concept and used generative AI tools to design the sneakers: one model per decade, from the 1950s to the 2000s.'}</p>
      <figure className="mb-8">
        <div className="bg-white px-6 py-8 sm:px-12 sm:py-10">
          <Image src={assets['brand-logo'].src} width={assets['brand-logo'].width} height={assets['brand-logo'].height}
            alt={es ? 'Logo de KAMPUS FOOTWEAR con su símbolo de estrella alargada.' : 'KAMPUS FOOTWEAR logo with its elongated star symbol.'}
            sizes="(min-width: 768px) 576px, 100vw" className="mx-auto h-auto w-full max-w-xl" />
        </div>
        <figcaption className="mt-2 text-xs leading-relaxed text-zinc-500">{es ? 'Identidad de la marca ficticia KAMPUS FOOTWEAR.' : 'Identity for the fictional KAMPUS FOOTWEAR brand.'}</figcaption>
      </figure>
      <p className={paragraph}>{es ? 'La colección recorre seis décadas, de los años 50 a los 2000. Generé e iteré las imágenes de producto con Google Flow, seleccionando y refinando las propuestas para mantener una familia reconocible y diferenciar el carácter de cada época.' : 'The collection spans six decades, from the 1950s to the 2000s. I generated and iterated on product imagery with Google Flow, selecting and refining the designs to keep the collection cohesive while giving each decade its own character.'}</p>
      <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3">
        {eras.map((era, index) => <Visual key={era} name={`collection-0${index + 1}` as AssetName} caption={era} small />)}
      </div>
      <div className="mt-8">
        <p className={paragraph}>{es ? 'Después de definir los diseños, generé diferentes vistas de cada modelo para mantener la consistencia visual en las distintas instancias de la experiencia en las que aparecen.' : 'Once the designs were defined, I generated multiple views of each model to maintain visual consistency wherever it appears throughout the experience.'}</p>
        <figure>
          <div className="overflow-x-auto">
            <div className="grid min-w-[640px] grid-cols-4 gap-3">
              {(es ? ['Vista lateral derecha', 'Vista lateral izquierda', 'Vista de la suela', 'Vista superior'] : ['Right side view', 'Left side view', 'Sole view', 'Top view']).map((view, index) => (
                <div key={view} className="relative aspect-square overflow-hidden">
                  <Image src={assets['product-views'].src} width={assets['product-views'].width} height={assets['product-views'].height}
                    alt={`Cruiser 50 · ${view}`} sizes="(min-width: 1024px) 464px, 320px"
                    className="absolute h-auto w-[200%] max-w-none"
                    style={{ left: index % 2 === 0 ? '0' : '-100%', top: index < 2 ? '0' : '-100%' }} />
                </div>
              ))}
            </div>
          </div>
          <figcaption className="mt-2 text-xs leading-relaxed text-zinc-500">{es ? 'Cruiser 50: vistas laterales, de la suela y desde arriba como referencia de consistencia del producto.' : 'Cruiser 50: side, sole and top views as a reference for product consistency.'}</figcaption>
        </figure>
      </div>
    </section>
    <section>
      <h2 className={heading}>{es ? 'El tiempo lineal como núcleo de interacción' : 'Linear time at the heart of the interaction'}</h2>
      <p className={paragraph}>{es ? 'La mayoría de los sitios se recorren de arriba abajo. Mi intención era explorar algo distinto a lo tradicional y reforzar el concepto: el tiempo se vive y se atraviesa. Pensé en trabajar sobre el eje Z, creando un túnel en el que el usuario se adentra al hacer scroll y recorre diferentes entornos.' : 'Most websites are explored from top to bottom. I wanted to try something beyond that familiar pattern and reinforce the concept: time is something we experience and move through. I decided to work along the Z axis, creating a tunnel that visitors move deeper into as they scroll, traveling through different environments.'}</p>
      <div className="w-1/2">
        <Visual name="tunnel-wireframe" caption={es ? 'Wireframe conceptual del túnel: planos en profundidad, producto central y contenidos en las paredes. Visualización generada con IA para explicar la interacción.' : 'Conceptual tunnel wireframe: receding planes, a central product and wall-mounted content. AI-generated visualization illustrating the interaction.'} />
      </div>
    </section>
    <section>
      <h2 className={heading}>{es ? 'De la guía visual a la implementación' : 'From visual direction to implementation'}</h2>
      <p className={paragraph}>{es ? 'La guía de Figma define un sistema común de composición y jerarquías, con paletas y recursos gráficos específicos para cada década. La conecté a Codex mediante MCP para usarla como referencia durante el desarrollo y revisar el resultado contra una intención visual explícita.' : 'Worked on a Figma visual guide for agents that establishes composition and hierarchy rules, with decade-specific color palettes and graphic elements. I connected it to Codex through MCP to guide implementation and review the output against a clear visual intention.'}</p>
      <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3">
        {eras.map((era, index) => <Visual key={era} name={`guide-0${index + 1}` as AssetName} caption={era} small />)}
      </div>
    </section>
    <section>
      <h2 className={heading}>{es ? 'Iterar sobre un MVP real' : 'Iterating on a working MVP'}</h2>
      <p className={paragraph}>{es ? 'El primer prototipo permitió probar el recorrido espacial. Las iteraciones posteriores ajustaron la dirección gráfica, la escala del producto, la navegación y la presentación de cada capítulo. El proceso combinó referencias de diseño, instrucciones acotadas y revisión en navegador.' : 'The first prototype let me test the spatial journey. Later iterations refined the graphics, product scale, navigation and chapter presentation through design references, focused instructions and browser review.'}</p>
      <div className="grid gap-6 md:grid-cols-2">
        <Visual name="first-prototype" caption={es ? 'Primera versión del recorrido.' : 'Early version of the journey.'} />
        <Visual name="refined-prototype" caption={es ? 'Refinamiento de la dirección visual.' : 'Refined visual direction.'} />
      </div>
    </section>
    <section>
      <div className="mb-8">
        <Visual name="hero" caption={es ? 'Producto e imágenes de campaña integrados en el túnel interactivo.' : 'Product and campaign imagery integrated into the interactive tunnel.'} />
      </div>
      <h2 className={heading}>{es ? 'Una colección, seis universos visuales' : 'One collection, six visual worlds'}</h2>
      <p className={paragraph}>{es ? 'Generé e iteré las imágenes de campaña con Google Flow y GPT Image. La selección y dirección de arte mantienen un vínculo reconocible entre época, producto, personajes, escenarios y color.' : 'I generated and iterated on the campaign imagery with Google Flow and GPT Image. Selection and art direction connect each decade’s product, characters, setting and palette into a recognizable visual world.'}</p>
      <div className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3">
        {eras.map((era, index) => <Visual key={era} name={`campaign-0${index + 1}` as AssetName} caption={era} small />)}
      </div>
    </section>
    <section>
      <h2 className={heading}>{es ? 'Diseñar el recorrido y sus transiciones' : 'Designing the journey and its transitions'}</h2>
      <p className={paragraph}>{es ? 'El scroll mueve la cámara por una galería continua. Las estaciones de TV y cuponera conectan el recorrido con los juegos; al cerrar un juego se recupera la posición del túnel. Una radio por décadas acompaña el desplazamiento: baja la música saliente, aparece una interferencia breve y entra la siguiente banda sonora, con música y efectos generados en ElevenLabs.' : 'Scrolling moves the camera through a continuous gallery. TV and coupon stations lead into the games; closing a game restores the visitor’s position in the tunnel. A decade-based radio follows the journey, fading out the current track, playing a short tuning sound and bringing in the next soundtrack, with music and effects generated in ElevenLabs.'}</p>
      <Visual name="tunnel" caption={es ? 'Estaciones de juego y campaña integradas en el recorrido.' : 'Game stations and campaign imagery integrated into the journey.'} />
    </section>
    <section>
      <h2 className={heading}>{es ? 'Seis minijuegos, seis formas de participar' : 'Six minigames, six ways to participate'}</h2>
      <p className={paragraph}>{es ? 'Cada época propone una mecánica breve: preparar milkshakes, saltar en la Luna, seguir el ritmo, patinar, encestar o esquivar virus. Los boards reúnen personajes, poses y entornos. Las recompensas Bronze, Silver y Gold son descuentos de demostración; no se emiten cupones reales.' : 'Each decade offers a short game: making milkshakes, jumping on the Moon, following a beat, skating, shooting hoops or dodging viruses. The boards bring characters, poses and environments together. Bronze, Silver and Gold rewards represent demonstration discounts, not redeemable coupons.'}</p>
      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2">
        {eras.map((era, index) => <Visual key={era} name={`game-board-0${index + 1}` as AssetName} caption={era} />)}
      </div>
    </section>
    <section>
      <h2 className={heading}>{es ? 'Sprites: del personaje al estado de juego' : 'Sprites: from character to game state'}</h2>
      <p className={paragraph}>{es ? 'Las planchas originales usan celdas de 256 × 256 px, transparencia y una línea de apoyo común para estabilizar los cambios de pose. Orbit tiene 16 frames; los otros personajes, 8. Con Codex integré las poses con los estados de movimiento, acción, error y celebración. El calzado de cada colección sigue siendo parte de la identidad del personaje.' : 'The original sheets use transparent 256 × 256 px cells and a shared baseline to keep pose changes stable. Orbit has 16 frames; the other characters have 8. Working with Codex, I connected poses to movement, action, error and celebration states. Each character wears the footwear from its collection.'}</p>
      <div className="grid items-start gap-x-8 gap-y-10 sm:grid-cols-2">
        {spriteNames.map((name, index) => <Visual key={name} name={`sprites-${name}`} caption={`${eras[index]} · ${es ? 'Plancha original de sprites' : 'Original sprite sheet'}`} />)}
      </div>
    </section>
    <section>
      <h2 className={heading}>{es ? 'De la identidad a la pantalla de juego' : 'From brand identity to gameplay'}</h2>
      <div className="grid items-start gap-6 md:grid-cols-2">
        <Visual name="game-start" caption={es ? 'Inicio del juego: controles y objetivos antes de comenzar.' : 'Game entry: controls and objectives before playing.'} />
        <Visual name="game-play" caption={es ? 'Shake It Up!: interfaz y personaje durante una partida.' : 'Shake It Up!: interface and character during gameplay.'} />
      </div>
    </section>
  </div>;
}
