import type { ReactNode } from 'react';
import type { LearningSection } from '@/data/learning';
import type { Locale } from '@/data/types';

type IconKind = 'folder' | 'browser' | 'server' | 'computer' | 'person' | 'globe' | 'database';

// Shared shapes keep computers, browsers and servers recognizable across diagrams.
function Drawing({ kind, className = '' }: { kind: IconKind; className?: string }) {
  return <svg viewBox="0 0 120 92" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`h-16 w-20 shrink-0 sm:h-20 sm:w-28 text-zinc-600 ${className}`}>
    {kind === 'folder' && <>
      <path d="M15 25V18h32l9 9h48v53H15Z" fill="#f5f1fa" />
      <path d="M15 33h89M36 50h45M36 59h32M36 68h39" />
      <path d="M27 17V8h29l9 9h28v9" />
    </>}
    {kind === 'computer' && <>
      <rect x="10" y="10" width="100" height="61" rx="5" />
      <path d="M15 17h90v43H15Z" fill="#f7f4fa" />
      <path d="M51 72v10m18-10v10M36 83h48M28 31h33m-33 9h59m-59 9h43" />
      <circle cx="60" cy="66" r="1" />
    </>}
    {kind === 'browser' && <>
      <rect x="10" y="10" width="100" height="72" rx="5" />
      <path d="M10 28h100" />
      <circle cx="19" cy="19" r="1" /><circle cx="25" cy="19" r="1" />
      <path d="M35 17h61v6H35Z" fill="#f5f1fa" />
      <path d="M22 40h30v29H22Z" fill="#eee7f6" /><path d="M61 41h35m-35 9h27m-27 9h35m-35 9h20" />
    </>}
    {kind === 'server' && <>
      {[10,35,60].map(y=><g key={y}><rect x="23" y={y} width="74" height="21" rx="5" fill="#f5f1fa" /><path d={`M34 ${y+10}h31`} /><circle cx="85" cy={y+10} r="2" /></g>)}
    </>}
    {kind === 'database' && <>
      <path d="M25 22v46c0 8 16 14 35 14s35-6 35-14V22" fill="#f5f1fa" />
      <ellipse cx="60" cy="22" rx="35" ry="14" />
      <path d="M25 44c0 8 16 14 35 14s35-6 35-14M25 66c0 8 16 14 35 14s35-6 35-14" />
    </>}
    {kind === 'person' && <>
      <circle cx="43" cy="24" r="12" /><path d="M24 77V60c0-18 39-18 39 0v17" fill="#f5f1fa" />
      <path d="M55 60h15m-3 17H21m44-1 8-30h34l-8 30ZM57 81h51" />
      <path d="M31 22q3-18 23-4M23 16q-10 1-8 12t17 4" />
    </>}
    {kind === 'globe' && <>
      <circle cx="60" cy="46" r="35" fill="#f7f4fa" />
      <ellipse cx="60" cy="46" rx="16" ry="35" /><path d="M25 46h70M31 27h58M31 65h58" />
    </>}
  </svg>;
}

function Node({ icon, title, detail }: { icon: IconKind; title: string; detail?: string }) {
  return <div className="flex min-w-0 flex-col items-center text-center">
    <Drawing kind={icon} />
    <p className="mt-2 text-xs font-bold leading-snug sm:text-sm">{title}</p>
    {detail && <p className="mt-1 max-w-[24ch] text-xs leading-relaxed text-zinc-500">{detail}</p>}
  </div>;
}
function Arrow({ label, twoWay = false }: { label?: string; twoWay?: boolean }) {
  return <div className="flex flex-col items-center justify-center gap-1 text-xs text-zinc-500">
    {label && <span className="text-center leading-snug">{label}</span>}
    <span aria-hidden="true" className="text-xl font-normal hidden">{twoWay ? '↕' : '↓'}</span>
    <span aria-hidden="true" className="text-xl font-normal">{twoWay ? '⇄' : '→'}</span>
  </div>;
}
function Flow({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[1fr_80px_1fr] sm:gap-4">{children}</div>;
}
function Figure({ children, caption }: { children: ReactNode; caption: string }) {
  return <figure className="mt-6 text-zinc-700" style={{ fontFamily: 'Arial, sans-serif' }}>
    {children}
    <figcaption className="mt-4 text-xs leading-relaxed text-zinc-500">{caption}</figcaption>
  </figure>;
}

export function SoftwareDiagram({ kind, locale }: { kind: NonNullable<LearningSection['softwareDiagram']>; locale: Locale }) {
  const es = locale === 'es';
  if (kind === 'project') return <Figure caption={es ? 'La interfaz es el resultado de combinar instrucciones, recursos y configuraciones.' : 'The interface is the result of combining instructions, resources and settings.'}>
    <Flow>
      <Node icon="folder" title={es ? 'Carpeta del proyecto' : 'Project folder'} detail={es ? 'Instrucciones · estilos · imágenes · datos' : 'Instructions · styles · images · data'} />
      <Arrow label={es ? 'Interpretar y ejecutar' : 'Interpret and run'} />
      <Node icon="browser" title={es ? 'Nuestro portfolio' : 'Our portfolio'} detail={es ? 'La aplicación que vemos y usamos' : 'The app we see and use'} />
    </Flow>
  </Figure>;
  if (kind === 'access') return <Figure caption={es ? 'Tres maneras de acceder al proyecto. Solo la tercera representa una publicación en internet.' : 'Three ways to access the project. Only the third shows an internet deployment.'}>
    <div className="space-y-6">
      <div>
        <p className="mb-3 text-xs font-bold">{es ? '01 · Archivo local' : '01 · Local file'} <span className="ml-2 font-mono font-normal text-zinc-500">file://</span></p>
        <div className="rounded-xl border border-dashed border-zinc-200 px-5 py-4">
          <p className="mb-3 text-xs text-zinc-500">{es ? 'Tu computadora' : 'Your computer'}</p>
          <Flow><Node icon="browser" title={es ? 'Navegador' : 'Browser'} /><Arrow label={es ? 'Lee' : 'Reads'} /><Node icon="folder" title={es ? 'Archivo guardado' : 'Saved file'} /></Flow>
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-bold">{es ? '02 · Servidor local' : '02 · Local server'} <span className="ml-2 font-mono font-normal text-zinc-500">localhost:5173</span></p>
        <div className="rounded-xl border border-dashed border-zinc-200 px-5 py-4">
          <p className="mb-3 text-xs text-zinc-500">{es ? 'Tu computadora' : 'Your computer'}</p>
          <Flow><Node icon="browser" title={es ? 'Navegador' : 'Browser'} /><Arrow twoWay label={es ? 'Pide / recibe' : 'Requests / receives'} /><Node icon="server" title={es ? 'Servidor de desarrollo' : 'Development server'} /></Flow>
        </div>
      </div>
      <div>
        <p className="mb-3 text-xs font-bold">{es ? '03 · Publicación en internet' : '03 · Published online'}</p>
        <Flow><div className="flex justify-center gap-3"><div className="flex flex-col items-center"><div className="flex -space-x-5"><Drawing kind="person" /><Drawing kind="person" /></div><p className="mt-2 text-xs font-bold sm:text-sm">{es ? 'Visitantes' : 'Visitors'}</p><p className="mt-1 max-w-[24ch] text-center text-xs text-zinc-500">{es ? 'Navegadores en distintas computadoras' : 'Browsers on different computers'}</p></div></div><Arrow twoWay label="Internet" /><Node icon="server" title={es ? 'Infraestructura remota' : 'Remote infrastructure'} detail={es ? 'Aloja la versión publicada' : 'Hosts the published version'} /></Flow>
      </div>
    </div>
  </Figure>;
  if (kind === 'request') return <Figure caption={es ? 'Cliente y servidor son roles. En desarrollo, ambos pueden estar en nuestra computadora.' : 'Client and server are roles. During development, both can run on our computer.'}>
    <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 sm:gap-4">
      <Node icon="browser" title={es ? 'Cliente: navegador' : 'Client: browser'} />
      <div className="space-y-3 text-center text-xs text-zinc-500"><p>{es ? 'Solicitud: quiero esta página' : 'Request: send me this page'} <span aria-hidden="true" className="block text-xl rotate-[-90deg]">↓</span></p><p><span aria-hidden="true" className="block text-xl rotate-[-90deg]">↑</span>{es ? 'Respuesta: estos son los recursos' : 'Response: here are the resources'}</p></div>
      <Node icon="server" title={es ? 'Servidor' : 'Server'} />
    </div>
  </Figure>;
  if (kind === 'ports') return <Figure caption={es ? 'Una misma computadora, distintos servicios. Los puertos son ejemplos, no valores obligatorios.' : 'One computer, several services. These ports are examples, not required values.'}>
    <div className="grid grid-cols-3 gap-3 sm:gap-5">
      {[['http://', es ? 'Protocolo' : 'Protocol'], ['localhost', es ? 'Tu computadora' : 'Your computer'], [':5173', es ? 'Puerto' : 'Port']].map(([value,label])=><div key={value} className="min-w-0"><p className="font-mono text-sm text-zinc-800 sm:text-lg">{value}</p><p className="mt-1 text-xs text-zinc-500">{label}</p></div>)}
    </div>
    <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
      <Node icon="computer" title="localhost" />
      <div className="space-y-3 text-sm">{['3000','5173','8000'].map((port,i)=><p key={port}><span aria-hidden="true" className="mr-3 text-zinc-400">↳</span><code className="font-mono">:{port}</code><span className="ml-3 text-xs text-zinc-500">{es ? 'Servicio' : 'Service'} {i+1}</span></p>)}</div>
    </div>
  </Figure>;
  if (kind === 'hosting') return <Figure caption={es ? 'Desplegar coloca una versión en el hosting. DNS ayuda al navegador a encontrarla por su nombre.' : 'Deployment puts a version on the host. DNS helps a browser find it by name.'}>
    <Flow><Node icon="folder" title={es ? 'Proyecto en tu computadora' : 'Project on your computer'} /><Arrow label="Deployment" /><Node icon="server" title="Hosting" detail="mi-proyecto.vercel.app" /></Flow>
    <div className="mt-7 grid grid-cols-[minmax(0,1fr)_48px_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[1fr_80px_1fr] sm:gap-4"><Node icon="globe" title="miproyecto.com" detail={es ? 'Dominio propio, opcional' : 'Custom domain, optional'} /><Arrow label="DNS" /><p className="text-center text-sm">{es ? 'Destino configurado en el hosting' : 'Configured destination on the host'}</p></div>
  </Figure>;
  if (kind === 'environments') return <Figure caption={es ? 'Un recorrido posible. Preview y staging son instancias diferentes y opcionales; el despliegue puede crear cualquiera de estos entornos.' : 'One possible workflow. Preview and staging are separate, optional steps; deployment can create any of these environments.'}>
    <ol className="grid grid-cols-2 gap-5 lg:grid-cols-4">
      {[
        ['Development',es ? 'Editar y probar' : 'Build and test','computer'],
        ['Preview',es ? 'Compartir y revisar' : 'Share and review','browser'],
        ['Staging',es ? 'Probar en condiciones similares a producción' : 'Test under production-like conditions','server'],
        ['Production',es ? 'Disponible para usuarios' : 'Available to users','globe'],
      ].map(([title,detail,icon],i)=><li key={title} className="relative"><p className="mb-1 text-center text-xs text-zinc-400">0{i+1}<span aria-hidden="true">{i < 3 ? ' →' : ''}</span></p><Node icon={icon as IconKind} title={title} detail={detail} /></li>)}
    </ol>
  </Figure>;
  if (kind === 'platform-roles') return <Figure caption={es ? 'Tres responsabilidades distintas que podemos combinar en una aplicación.' : 'Three different responsibilities we can bring together in one app.'}>
    <div className="grid grid-cols-1 gap-6 min-[480px]:grid-cols-3 min-[480px]:gap-4">
      <Node icon="folder" title="GitHub" detail={es ? 'Código e historial del proyecto' : 'Project code and version history'} />
      <Node icon="server" title="Vercel" detail={es ? 'Publicación y ejecución de la app' : 'App deployment and hosting'} />
      <Node icon="database" title="Supabase" detail={es ? 'Datos, usuarios y sesiones' : 'Data, users and sessions'} />
    </div>
  </Figure>;
  if (kind === 'platform-connections') return <Figure caption={es ? 'Arriba viaja el código para publicar una versión. Abajo viajan las solicitudes y los datos durante el uso de la app.' : 'The top flow moves code into a deployment. The bottom flow moves requests and data while someone uses the app.'}>
    <div className="space-y-8">
      <div>
        <p className="mb-4 text-sm font-bold">{es ? '01 · Publicar un cambio' : '01 · Publish a change'}</p>
        <Flow>
          <Node icon="folder" title="GitHub" detail={es ? 'Recibe nuestro push' : 'Receives our push'} />
          <Arrow label={es ? 'Build y despliegue' : 'Build and deploy'} />
          <Node icon="server" title="Vercel" detail={es ? 'Nueva versión disponible' : 'New version available'} />
        </Flow>
      </div>
      <div>
        <p className="mb-4 text-sm font-bold">{es ? '02 · Consultar los favoritos' : '02 · Load saved favourites'}</p>
        <div className="grid grid-cols-1 items-start gap-3 min-[640px]:grid-cols-[1fr_48px_1fr_48px_1fr] min-[640px]:gap-2">
          <Node icon="browser" title={es ? 'Navegador' : 'Browser'} detail={es ? 'Interfaz que usa la persona' : 'The interface someone uses'} />
          <div className="flex justify-center self-center text-xl text-zinc-400" aria-hidden="true"><span className="min-[640px]:hidden">↕</span><span className="hidden min-[640px]:inline">⇄</span></div>
          <Node icon="server" title={es ? 'App en Vercel' : 'App on Vercel'} detail={es ? 'Backend que procesa la solicitud' : 'Backend handling the request'} />
          <div className="flex justify-center self-center text-xl text-zinc-400" aria-hidden="true"><span className="min-[640px]:hidden">↕</span><span className="hidden min-[640px]:inline">⇄</span></div>
          <Node icon="database" title="Supabase" detail={es ? 'Base de datos y permisos del usuario' : 'Database and user permissions'} />
        </div>
      </div>
    </div>
  </Figure>;
  if (kind === 'google-login') {
    const steps = es ? [
      {
        title: 'La persona elige «Continuar con Google»',
        route: 'Navegador → Supabase Auth → Google',
        text: 'La app inicia el login con Supabase Auth, que redirige el navegador a Google. Allí la persona elige su cuenta y autoriza el acceso solicitado. Si tiene que escribir su contraseña, lo hace en Google.'
      },
      {
        title: 'Google devuelve una respuesta a Supabase',
        route: 'Google → Supabase Auth · a través del navegador',
        text: 'Google envía un código de autorización a la dirección de retorno de Supabase. Supabase lo intercambia con Google, verifica la identidad y vincula o crea el usuario correspondiente.'
      },
      {
        title: 'Supabase devuelve el navegador a nuestra app',
        route: 'Supabase Auth → App en Vercel · a través del navegador',
        text: 'El navegador llega a la ruta de retorno de nuestra aplicación con un código de Supabase. Es un código diferente del que Google le entregó antes a Supabase.'
      },
      {
        title: 'Nuestra app obtiene su sesión',
        route: 'App en Vercel ⇄ Supabase Auth',
        text: 'El código de esa ruta se ejecuta en Vercel e intercambia el código recibido por una sesión con Supabase Auth. La sesión incluye tokens: credenciales que permiten acreditar el acceso, sin usar la contraseña de Google.'
      },
      {
        title: 'El navegador conserva la sesión',
        route: 'App en Vercel → Navegador',
        text: 'En esta implementación, la app guarda la sesión en cookies: pequeños datos que el navegador conserva para este sitio. El navegador las envía en las siguientes solicitudes a nuestra app; el servidor valida la identidad antes de responder con contenido privado.'
      },
      {
        title: 'La persona puede consultar sus favoritos',
        route: 'App en Vercel ⇄ Base de datos de Supabase',
        text: 'Nuestro backend consulta los favoritos usando la identidad del usuario. Configuramos permisos por fila, conocidos como RLS, para que cada persona pueda acceder a sus propios registros. La app recibe los datos y los muestra en el navegador.'
      }
    ] : [
      {
        title: 'Someone chooses “Continue with Google”',
        route: 'Browser → Supabase Auth → Google',
        text: 'The app starts sign-in through Supabase Auth, which redirects the browser to Google. The person chooses an account and approves the requested access. If they need to enter a password, they do so on Google.'
      },
      {
        title: 'Google sends a response back to Supabase',
        route: 'Google → Supabase Auth · via the browser',
        text: 'Google sends an authorization code to Supabase’s callback address. Supabase exchanges it with Google, verifies the identity and links or creates the corresponding user.'
      },
      {
        title: 'Supabase sends the browser back to our app',
        route: 'Supabase Auth → App on Vercel · via the browser',
        text: 'The browser reaches our app’s callback route with a Supabase code. This is a different code from the one Google sent to Supabase earlier.'
      },
      {
        title: 'Our app gets its own session',
        route: 'App on Vercel ⇄ Supabase Auth',
        text: 'Our callback code runs on Vercel and exchanges the code it received for a session with Supabase Auth. The session includes tokens: credentials that establish access without using the person’s Google password.'
      },
      {
        title: 'The browser keeps the session',
        route: 'App on Vercel → Browser',
        text: 'In this setup, the app stores the session in cookies: small pieces of data the browser keeps for this site. The browser sends them with subsequent requests to our app; the server verifies the user’s identity before returning private content.'
      },
      {
        title: 'The person can load their saved favourites',
        route: 'App on Vercel ⇄ Supabase database',
        text: 'Our backend queries favourites using the signed-in user’s identity. We configure Row Level Security, or RLS, so each person can access their own records. The app receives the data and displays it in the browser.'
      }
    ];
    return <Figure caption={es ? 'Autenticación es comprobar quién es la persona. Autorización es decidir a qué puede acceder. Iniciar sesión no da permiso para leer todos los datos. GitHub no participa en este recorrido.' : 'Authentication checks who someone is. Authorization determines what they can access. Signing in doesn’t grant access to everyone’s data. GitHub isn’t part of this flow.'}>
      <ol className="divide-y divide-zinc-200/70">
        {steps.map((step, index) => <li key={step.title} className="flex gap-3 py-5 first:pt-0 sm:gap-5">
          <span aria-hidden="true" className="w-5 shrink-0 pt-0.5 font-mono text-xs text-zinc-400">0{index + 1}</span>
          <div className="min-w-0">
            <h3 className="text-sm font-bold leading-relaxed">{step.title}</h3>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">{step.route}</p>
            <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
          </div>
        </li>)}
      </ol>
    </Figure>;
  }
  return <><Figure caption={es ? 'El ciclo se repite con cada mejora. El repositorio es opcional y guardar código no equivale a publicar la aplicación.' : 'The cycle repeats with each improvement. A repository is optional, and saving code is different from publishing the app.'}>
    <ol className="space-y-0">
      {[
        [es ? 'Crear el proyecto' : 'Create the project',es ? 'Archivos y carpetas' : 'Files and folders','folder'],
        [es ? 'Modificar el código' : 'Change the code',es ? 'Con un agente o manualmente' : 'With an agent or by hand','computer'],
        [es ? 'Visualizar y probar localmente' : 'View and test locally',es ? 'Navegador · servidor local' : 'Browser · local server','browser'],
        [es ? 'Guardar y versionar, si lo necesitamos' : 'Save and version, if needed',es ? 'Repositorio · por ejemplo, GitHub' : 'Repository · for example, GitHub','folder'],
        [es ? 'Desplegar una versión para revisión' : 'Deploy a version for review',es ? 'Hosting · URL de preview' : 'Hosting · preview URL','server'],
        [es ? 'Revisar y probar lo desplegado' : 'Review and test the deployment',es ? 'Ajustar y volver a desplegar si hace falta' : 'Refine and redeploy as needed','browser'],
        [es ? 'Publicar y comprobar' : 'Release and check',es ? 'Producción · URL para visitantes' : 'Production · URL for visitors','globe'],
      ].map(([title,detail,icon],i)=><li key={title} className="relative flex items-center gap-4 py-4"><span className="w-5 shrink-0 font-mono text-xs text-zinc-400">0{i+1}</span><Drawing kind={icon as IconKind} className="!h-12 !w-16" /><div><p className="text-sm font-bold">{title}</p><p className="mt-1 text-xs leading-relaxed text-zinc-500">{detail}</p></div>{i < 6 && <span aria-hidden="true" className="absolute -bottom-2 left-[71px] z-10 text-sm text-zinc-400">↓</span>}</li>)}
    </ol>
  </Figure>
  <details className="mt-7 text-xs leading-relaxed text-zinc-500">
    <summary className="cursor-pointer underline underline-offset-4">{es ? 'Referencias para seguir leyendo' : 'Further reading'}</summary>
    <ul className="mt-3 space-y-2">
      <li><a className="underline underline-offset-4" href="https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Tools_and_setup/set_up_a_local_testing_server" target="_blank" rel="noopener noreferrer">MDN · {es ? 'Archivos locales y servidores de prueba' : 'Local files and testing servers'}</a></li>
      <li><a className="underline underline-offset-4" href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages" target="_blank" rel="noopener noreferrer">GitHub Pages · {es ? 'Hosting estático' : 'Static hosting'}</a></li>
      <li><a className="underline underline-offset-4" href="https://vercel.com/docs/deployments" target="_blank" rel="noopener noreferrer">Vercel · {es ? 'Despliegues y entornos' : 'Deployments and environments'}</a></li>
    </ul>
  </details></>;
}
