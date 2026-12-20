import type { LearningSection } from './learning';

export const softwareDevelopmentSections: LearningSection[] = [
  {
    "id": "what-we-build",
    "title": {
      "es": "¿Qué estamos construyendo cuando desarrollamos software?",
      "en": "What are we actually building?"
    },
    "paragraphs": {
      "es": [
        "Detrás de un sitio o una aplicación suele haber algo bastante concreto: **archivos organizados en carpetas**. Algunos contienen instrucciones; otros definen la apariencia, guardan datos o aportan imágenes y configuraciones. Estos archivos pueden hacer referencia unos a otros, permitiendo que sus contenidos y funcionalidades se complementen. Juntos forman un proyecto.",
        "Por ejemplo, un archivo HTML puede hacer referencia a un archivo CSS que define su apariencia, a un archivo JavaScript que incorpora comportamientos o a una imagen ubicada en otra carpeta del proyecto."
      ],
      "en": [
        "Behind a website or an app, there is usually something quite tangible: **files organized into folders**. Some contain instructions; others define the appearance, hold data, or provide images and settings. These files can reference one another, allowing their content and functionality to work together. Together, they make up a project.",
        "For example, an HTML file can reference a CSS file that defines its appearance, a JavaScript file that adds behavior, or an image stored in another folder within the project."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1
      ],
      "en": [
        0,
        1
      ]
    }
  },
  {
    "id": "file-types",
    "projectExplorer": true,
    "title": {
      "es": "¿Qué tipos de archivos podemos encontrar?",
      "en": "What types of files might we find?"
    },
    "paragraphs": {
      "es": [
        "Imaginemos que queremos crear un sitio para mostrar nuestros trabajos. La pantalla que diseñamos es el resultado visible, pero el proyecto también contiene las instrucciones y los recursos que hacen posible mostrarla y utilizarla.",
        "Cuando trabajamos con un **agente de código**, le damos acceso a ese proyecto para que pueda leer, crear, modificar o eliminar archivos dentro del alcance que le permitimos. Pedirle que cambie un botón no modifica solamente un dibujo: cambia los archivos que definen esa parte de la experiencia.",
        "Llamamos **código fuente** a las instrucciones escritas con las que desarrollamos el software. No siempre son exactamente los archivos que recibe quien lo usa: algunas herramientas los transforman y preparan antes de entregar una versión que el navegador pueda ejecutar.",
        "Vamos a usar el desarrollo web como hilo conductor. También existen aplicaciones móviles, programas de escritorio y otros tipos de software; no todos funcionan de la misma manera."
      ],
      "en": [
        "Let’s say we’re building a website to showcase our work. The screen we design is the visible result, but the project also includes the instructions and resources that make that screen work.",
        "When we work with a **coding agent**, we give it access to the project so it can read, create, change or delete files within the permissions we allow. Asking it to change a button does more than update a picture: it changes the files that define that part of the experience.",
        "**Source code** is the set of written instructions we use to develop software. It isn’t always exactly what people receive: some tools transform and prepare those files before delivering a version a browser can run.",
        "We’ll follow a web project throughout this article. Mobile apps, desktop programs and other kinds of software exist too, and they don’t all work in the same way."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2,
        3
      ],
      "en": [
        0,
        1,
        2,
        3
      ]
    },
    "softwareDiagram": "project"
  },
  {
    "id": "seeing-the-project",
    "title": {
      "es": "¿Cómo podemos ver lo que estamos desarrollando?",
      "en": "How can we see what we’re building?"
    },
    "paragraphs": {
      "es": [
        "Nuestro sitio empieza en una carpeta de nuestra computadora. Podemos verlo de distintas maneras, según cómo esté construido y qué queramos probar.",
        "**Abriendo un archivo directamente.** Si hacemos doble clic en un archivo HTML —un archivo que describe la estructura de una página—, el navegador puede abrirlo con una dirección que comienza con file://. Está leyendo un archivo de nuestro almacenamiento local. Para una página sencilla puede alcanzar; otras funcionalidades necesitan un servidor, o que los archivos se preparen mediante un proceso de compilación.",
        "**Utilizando un servidor local.** Iniciamos un programa que sirve el proyecto desde nuestra propia computadora y lo abrimos en una dirección como http://localhost:5173. Ahora el navegador le pide los recursos a ese programa, en lugar de leerlos directamente del disco. Los servidores de desarrollo suelen actualizar la vista al guardar cambios, aunque esto depende de la herramienta.",
        "Esto no significa que estemos subiendo el sitio a internet. **Localhost apunta a la computadora desde la que accedemos**: compartir esa dirección no permite que otra persona vea automáticamente nuestro proyecto.",
        "**Publicando el proyecto en internet.** Al desplegarlo en una plataforma como Vercel, Netlify o GitHub Pages, ponemos una versión en infraestructura remota. Los recursos necesarios para mostrar o ejecutar la aplicación quedan disponibles mediante una URL a la que pueden acceder otras personas, según los permisos de esa publicación.",
        "Las plataformas no ofrecen todas lo mismo. GitHub Pages sirve archivos estáticos, es decir, archivos ya preparados. Otras plataformas también permiten ejecutar código en servidores. La opción adecuada depende de lo que haga nuestra aplicación."
      ],
      "en": [
        "Our website starts in a folder on our computer. There are different ways to view it, depending on how it is built and what we want to test.",
        "**Opening a file directly.** Double-clicking an HTML file—a file that describes a page’s structure—can open it in a browser at an address beginning with file://. The browser is reading from our local storage. That may be enough for a simple page; other features need a server, or files that have been prepared through a build process.",
        "**Using a local server.** We start a program that serves the project from our own computer, then open an address such as http://localhost:5173. Instead of reading the files directly from disk, the browser requests them from that program. Development servers often refresh the view when we save changes, although the exact behavior depends on the tool.",
        "This doesn’t mean we’re uploading the site to the internet. **Localhost points to the computer we’re accessing it from**: sending someone that address won’t automatically let them see our project.",
        "**Publishing the project online.** Deploying to a platform such as Vercel, Netlify or GitHub Pages puts a version on remote infrastructure. The resources needed to display or run the app become available at a URL other people can visit, subject to that deployment’s access settings.",
        "These platforms don’t all provide the same capabilities. GitHub Pages serves static files: files that are already prepared. Other platforms can also run code on servers. The right choice depends on what our application needs to do."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2,
        3,
        4,
        5
      ],
      "en": [
        0,
        1,
        2,
        3,
        4,
        5
      ]
    },
    "softwareDiagram": "access"
  },
  {
    "id": "what-is-a-server",
    "title": {
      "es": "¿Qué es un servidor?",
      "en": "What is a server?"
    },
    "paragraphs": {
      "es": [
        "Un **servidor** puede ser una computadora que ofrece un servicio, o el programa que recibe solicitudes y devuelve respuestas. El contexto nos ayuda a entender de cuál estamos hablando.",
        "No tiene que ser una máquina enorme en un centro de datos. Cuando iniciamos un servidor local, **nuestra propia computadora está cumpliendo ese rol**. En una aplicación publicada, ese trabajo puede repartirse entre varias máquinas remotas.",
        "El navegador actúa como **cliente**: pide una página o un recurso. El servidor recibe esa solicitud y devuelve una respuesta, por ejemplo los archivos para mostrar la página. Después, el navegador los interpreta y construye lo que vemos en pantalla."
      ],
      "en": [
        "A **server** can mean a computer that provides a service, or the program that receives requests and sends back responses. The context tells us which meaning is intended.",
        "It doesn’t have to be a huge machine in a data center. When we start a local server, **our own computer is taking on that role**. A published app may spread the same work across several remote machines.",
        "The browser acts as a **client**: it asks for a page or a resource. The server receives that request and sends a response, such as the files needed to display the page. The browser then interprets them and builds what we see on screen."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2
      ],
      "en": [
        0,
        1,
        2
      ]
    },
    "softwareDiagram": "request"
  },
  {
    "id": "server-roles",
    "title": {
      "es": "¿Qué tipos de servidores existen?",
      "en": "What can a server do?"
    },
    "paragraphs": {
      "es": [
        "Podemos distinguir servidores por la función que cumplen. Un **servidor web** entrega páginas, imágenes y otros recursos web. Un **servidor de aplicaciones** ejecuta lógica: por ejemplo, procesa una inscripción y decide qué respuesta enviar. Un **servidor de base de datos** permite guardar, consultar y modificar datos, como los trabajos que mostramos en nuestro sitio.",
        "Estas responsabilidades pueden convivir en una misma computadora o distribuirse entre distintas máquinas y servicios. No necesitamos imaginar una computadora separada por cada función.",
        "**Local y remoto describen dónde se ejecuta el servidor**, no qué tarea realiza. Un servidor local corre en nuestra computadora; uno remoto funciona en otra, a la que accedemos a través de una red. Cualquiera de los roles anteriores puede ejecutarse de una u otra manera."
      ],
      "en": [
        "We can describe servers by the job they do. A **web server** delivers pages, images and other web resources. An **application server** runs logic: it might process a registration and decide what response to send. A **database server** lets us store, retrieve and update data, such as the projects shown on our website.",
        "These responsibilities can share one computer or be spread across different machines and services. Each role doesn’t necessarily need its own physical computer.",
        "**Local and remote describe where a server runs**, rather than what it does. A local server runs on our computer; a remote one runs on another computer we reach over a network. Any of these roles can run locally or remotely."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2
      ],
      "en": [
        0,
        1,
        2
      ]
    }
  },
  {
    "id": "localhost-ip-ports",
    "title": {
      "es": "Entender localhost, las direcciones IP y los puertos",
      "en": "Understanding localhost, IP addresses and ports"
    },
    "paragraphs": {
      "es": [
        "Una **dirección IP** es una dirección numérica que permite identificar un equipo en una red y dirigir la comunicación al destino correcto. Localhost es un nombre especial que vuelve a nuestro propio equipo; habitualmente corresponde a 127.0.0.1 o a su equivalente en IPv6, ::1.",
        "El **puerto** permite indicar a qué servicio de esa computadora queremos hablarle. Podemos pensar en la computadora como un edificio y en los puertos como puertas de entrada a diferentes servicios.",
        "En http://localhost:5173, http indica el protocolo, es decir, las reglas de comunicación; localhost indica nuestra propia computadora; y 5173 es el puerto en el que el servidor está escuchando solicitudes.",
        "Podemos tener varios servicios funcionando al mismo tiempo, por ejemplo en localhost:3000, localhost:5173 y localhost:8000. **Esos números no pertenecen a una tecnología en particular**: lo importante es abrir el puerto que utiliza nuestro servidor. Si el servidor se detiene, esa dirección deja de responder."
      ],
      "en": [
        "An **IP address** is a numerical address that identifies a computer on a network, helping communication reach the right destination. Localhost is a special name that loops back to our own computer. It usually resolves to 127.0.0.1 or its IPv6 equivalent, ::1.",
        "A **port** identifies which service on that computer we want to reach. Think of the computer as a building, with ports as entrances to different services.",
        "In http://localhost:5173, http specifies the protocol—the rules used for communication. Localhost means our own computer, and 5173 is the port where the server is listening for requests.",
        "Several services can run at once, for example at localhost:3000, localhost:5173 and localhost:8000. **Those numbers aren’t exclusive to any particular technology**: we need to open the port our server is actually using. If the server stops, that address stops responding."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2,
        3
      ],
      "en": [
        0,
        1,
        2,
        3
      ]
    },
    "softwareDiagram": "ports"
  },
  {
    "id": "hosting-deployment-domains",
    "title": {
      "es": "Hosting, deployment y dominios",
      "en": "Hosting, deployment and domains"
    },
    "paragraphs": {
      "es": [
        "**Hosting** es la infraestructura o el servicio que aloja los recursos del proyecto y los hace accesibles. Es el lugar donde vive una versión de nuestro sitio fuera de nuestra computadora.",
        "**Deployment**, o despliegue, es el proceso de preparar y colocar una versión del software en un entorno determinado. Puede ser una versión para revisar o la que van a utilizar nuestros visitantes. Desplegar no siempre significa publicar directamente en producción.",
        "Un **dominio** es un nombre que facilita llegar al sitio. Podemos desplegar nuestro portfolio en Vercel y recibir una dirección como mi-proyecto.vercel.app. Después, si queremos, podemos asociarle miproyecto.com como dominio propio.",
        "Comprar un dominio no crea ni publica el sitio. Tampoco necesitamos comprar uno para publicar: muchas plataformas nos dan una dirección. El **DNS** es el sistema que permite resolver esos nombres hacia sus destinos; según la configuración, puede hacerlo mediante direcciones IP u otros nombres."
      ],
      "en": [
        "**Hosting** is the infrastructure or service that stores our project’s resources and makes them accessible. It gives a version of our website somewhere to live beyond our own computer.",
        "**Deployment** is the process of preparing and placing a version of the software in a particular environment. It might be a version for review or the one our visitors will use. Deploying doesn’t always mean releasing straight to production.",
        "A **domain** is a name that makes a site easier to reach. We might deploy our portfolio to Vercel and get an address such as mi-proyecto.vercel.app. Later, we could connect our own domain, miproyecto.com.",
        "Buying a domain doesn’t create or publish a website. We don’t have to buy one to publish either: many platforms provide an address. **DNS** is the system that resolves these names to their destinations, using IP addresses or other names depending on the configuration."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2,
        3
      ],
      "en": [
        0,
        1,
        2,
        3
      ]
    },
    "softwareDiagram": "hosting"
  },
  {
    "id": "environments",
    "title": {
      "es": "Los distintos entornos de desarrollo",
      "en": "Different environments, different purposes"
    },
    "paragraphs": {
      "es": [
        "No solemos probar cada cambio directamente en el sitio que están usando otras personas. Un **entorno** es el contexto en el que ejecutamos una versión de la aplicación, con sus configuraciones y recursos.",
        "**Development.** Es donde hacemos y probamos cambios mientras desarrollamos. Suele estar en nuestra computadora, pero también puede funcionar en un equipo remoto.",
        "**Preview.** Es una versión compartible para revisar un cambio antes de incorporarlo a la versión pública. Puede tener su propia URL y existir junto a otras previews.",
        "**Staging.** Es un entorno de prueba que intenta reproducir las condiciones de producción. Sirve para comprobar cómo se comporta el conjunto antes de una publicación. Una preview no es necesariamente staging.",
        "**Production.** Es la versión que utilizan los usuarios finales. Por eso conviene revisar el recorrido completo y comprobar lo publicado, además de verificarlo en nuestra computadora.",
        "No todos los proyectos necesitan todos estos entornos ni un recorrido idéntico. Pueden funcionar varias versiones a la vez: seguimos trabajando en una, compartimos otra para revisión y mantenemos estable la que ven los visitantes."
      ],
      "en": [
        "We usually avoid testing every change on the site people are already using. An **environment** is the setup where a version of the app runs, with its own configuration and resources.",
        "**Development.** This is where we make and test changes as we build. It often runs on our own computer, but it can also run remotely.",
        "**Preview.** A shareable version for reviewing a change before it reaches the public site. It can have its own URL and exist alongside other previews.",
        "**Staging.** A testing environment that aims to reproduce production conditions, so we can check how everything works together before a release. A preview isn’t necessarily a staging environment.",
        "**Production.** The version people actually use. That’s why it matters to check the full experience after publishing, as well as testing it on our computer.",
        "Not every project needs all these environments or follows exactly the same path. Multiple versions can run at once: one we’re working on, another we’re sharing for review, and a stable version for visitors."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2,
        3,
        4,
        5
      ],
      "en": [
        0,
        1,
        2,
        3,
        4,
        5
      ]
    },
    "softwareDiagram": "environments"
  },
  {
    "id": "github-vercel-supabase",
    "title": {
      "es": "GitHub, Vercel y Supabase: qué hace cada uno",
      "en": "GitHub, Vercel and Supabase: who does what?"
    },
    "paragraphs": {
      "es": [
        "Imaginemos una nueva función para nuestro portfolio: los visitantes pueden iniciar sesión y guardar sus proyectos favoritos. Para construirla, podríamos combinar estas tres herramientas, cada una con un papel diferente.",
        "**GitHub guarda el código y su historia.** Allí alojamos el repositorio: los archivos del proyecto y sus cambios. Con Git, un commit registra un cambio en nuestra copia local; un push envía esos commits a GitHub. Esto nos permite compartir el trabajo y recuperar versiones anteriores. Los favoritos de los visitantes no se guardan en el repositorio.",
        "**Vercel publica y ejecuta nuestra aplicación.** Prepara el proyecto para su publicación y entrega al navegador los archivos de la interfaz, el frontend. También puede ejecutar código del lado del servidor, el backend, para procesar solicitudes y comunicarse con otros servicios.",
        "**Supabase aporta servicios de backend.** Incluye una base de datos PostgreSQL para guardar información, un servicio de autenticación llamado Auth para gestionar usuarios y sesiones, y almacenamiento de archivos. En este ejemplo, Auth nos ayuda con el login y la base de datos conserva los favoritos de cada persona. Tenemos que construir la función y configurar sus permisos: estas herramientas no lo resuelven por sí solas."
      ],
      "en": [
        "Imagine adding a feature to our portfolio: visitors can sign in and save their favourite projects. We could build it with these three tools, each handling a different part of the job.",
        "**GitHub keeps our code and its history.** It hosts the repository: the project files and a record of changes. With Git, a commit records a change locally; a push sends those commits to GitHub. We can share our work and recover earlier versions. Visitors’ saved favourites don’t belong in this repository.",
        "**Vercel deploys and runs our app.** It builds the project for deployment and serves the interface files—the frontend—to the browser. It can also run server-side code, or backend logic, to handle requests and communicate with other services.",
        "**Supabase provides backend services.** These include a PostgreSQL database, Auth for managing users and sessions, and file storage. In our example, Auth helps people sign in and the database stores their favourites. We still need to build the feature and configure its permissions; connecting these tools won’t do that work for us."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        1,
        2,
        3
      ],
      "en": [
        1,
        2,
        3
      ]
    },
    "softwareDiagram": "platform-roles",
    "references": [
      {
        "title": {
          "es": "GitHub · Repositorios",
          "en": "GitHub · Repositories"
        },
        "url": "https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories"
      },
      {
        "title": {
          "es": "Vercel · Funciones de servidor",
          "en": "Vercel · Server-side functions"
        },
        "url": "https://vercel.com/docs/functions"
      },
      {
        "title": {
          "es": "Supabase · Arquitectura y servicios",
          "en": "Supabase · Architecture and services"
        },
        "url": "https://supabase.com/docs/guides/getting-started/architecture"
      }
    ]
  },
  {
    "id": "platform-connections",
    "title": {
      "es": "Cómo se conectan estas herramientas",
      "en": "How these tools work together"
    },
    "paragraphs": {
      "es": [
        "**Al publicar un cambio.** Editamos el código, guardamos los commits y hacemos push a GitHub. Si conectamos ese repositorio con Vercel, la integración puede detectar el cambio, preparar una nueva versión y desplegarla. Según la rama y la configuración del proyecto, el resultado puede ser una preview o una actualización de producción.",
        "**Cuando alguien usa el sitio.** Su navegador recibe la interfaz desde Vercel. Si pide ver sus favoritos, en este ejemplo la solicitud llega a nuestro backend en Vercel. Ese código comprueba la identidad del usuario y consulta Supabase en su nombre; luego devuelve los datos para mostrarlos en la página. GitHub no interviene en esta consulta: su papel fue aportar el código que desplegamos.",
        "**La conexión con Supabase se programa y se configura.** Nuestra aplicación necesita saber a qué proyecto de Supabase conectarse y con qué credenciales y permisos. Esos ajustes suelen definirse mediante variables de entorno. Conectar GitHub con Vercel no conecta automáticamente nuestra interfaz con la base de datos.",
        "Este es un recorrido posible. También podemos comunicar el navegador directamente con las API de Supabase, siempre con los permisos correspondientes. Lo importante es distinguir el recorrido del código hasta su publicación del recorrido de las solicitudes y los datos cuando usamos la aplicación."
      ],
      "en": [
        "**When we publish a change.** We edit the code, commit our changes and push them to GitHub. Once the repository is connected to Vercel, the integration can detect the update, build a new version and deploy it. The branch and project settings determine whether that produces a preview or updates production.",
        "**When someone uses the site.** Their browser gets the interface from Vercel. In this example, a request to view saved favourites goes to our backend running on Vercel. That code verifies the user’s identity and queries Supabase on their behalf, then returns the data to display. GitHub isn’t involved in that request; it supplied the code we deployed.",
        "**Connecting to Supabase takes code and configuration.** The app needs to know which Supabase project to use, along with the appropriate credentials and permissions. These settings are often provided through environment variables. Linking GitHub to Vercel doesn’t automatically wire our interface up to a database.",
        "This is one possible setup. A browser can also call Supabase APIs directly, with the right access controls. The useful distinction is between the journey our code takes to get published and the requests and data that move between services while someone uses the app."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2
      ],
      "en": [
        0,
        1,
        2
      ]
    },
    "softwareDiagram": "platform-connections",
    "references": [
      {
        "title": {
          "es": "Vercel · Integración con GitHub",
          "en": "Vercel · GitHub integration"
        },
        "url": "https://vercel.com/docs/git/vercel-for-github"
      },
      {
        "title": {
          "es": "Vercel · Variables de entorno",
          "en": "Vercel · Environment variables"
        },
        "url": "https://vercel.com/docs/environment-variables"
      },
      {
        "title": {
          "es": "Supabase · API y permisos de acceso",
          "en": "Supabase · API access controls"
        },
        "url": "https://supabase.com/docs/guides/api/securing-your-api"
      }
    ]
  },
  {
    "id": "google-login",
    "title": {
      "es": "Un ejemplo: iniciar sesión con Google",
      "en": "An example: signing in with Google"
    },
    "paragraphs": {
      "es": [
        "Sigamos con nuestro portfolio de ejemplo. Elegimos Supabase Auth para gestionar las sesiones y Google para confirmar la identidad de la persona. Configuramos el proveedor Google y las direcciones de retorno, llamadas callbacks, para que cada servicio sepa dónde continuar el proceso.",
        "En este ejemplo, el navegador vuelve a una ruta de nuestro servidor, alojado en Vercel, para completar el login. Google confirma quién somos; Supabase Auth gestiona la sesión con la que entramos a nuestra app. Son funciones relacionadas, pero diferentes."
      ],
      "en": [
        "Back to our example portfolio. We choose Supabase Auth to manage sessions and Google to verify people’s identities. We configure Google as a sign-in provider and set up the return addresses, or callbacks, so each service knows where to send the browser next.",
        "In this example, the browser returns to a callback on our app’s server, hosted on Vercel, to complete sign-in. Google verifies who we are; Supabase Auth manages the session we use to access our app. Those are connected but distinct jobs."
      ]
    },
    "softwareDiagram": "google-login",
    "references": [
      {
        "title": {
          "es": "Supabase · Login con Google",
          "en": "Supabase · Sign in with Google"
        },
        "url": "https://supabase.com/docs/guides/auth/social-sign-in/auth-google"
      },
      {
        "title": {
          "es": "Google · Flujo de autorización para aplicaciones web",
          "en": "Google · Authorization flow for web apps"
        },
        "url": "https://developers.google.com/identity/protocols/oauth2/web-server"
      },
      {
        "title": {
          "es": "Supabase · Intercambio de código y sesión con PKCE",
          "en": "Supabase · PKCE code exchange and sessions"
        },
        "url": "https://supabase.com/docs/guides/auth/sessions/pkce-flow"
      },
      {
        "title": {
          "es": "Supabase · Sesiones del lado del servidor",
          "en": "Supabase · Server-side sessions"
        },
        "url": "https://supabase.com/docs/guides/auth/server-side"
      },
      {
        "title": {
          "es": "Supabase · Permisos por fila (RLS)",
          "en": "Supabase · Row Level Security"
        },
        "url": "https://supabase.com/docs/guides/database/postgres/row-level-security"
      }
    ]
  },
  {
    "id": "connecting-everything",
    "title": {
      "es": "Cómo se conecta todo",
      "en": "Putting it all together"
    },
    "paragraphs": {
      "es": [
        "Volvamos a nuestro portfolio. Empezamos con una carpeta de archivos, modificamos el código —por nuestra cuenta o con un agente de IA— y miramos el resultado en el navegador utilizando un servidor local.",
        "Podemos guardar el código y su historial en un **repositorio**, por ejemplo en GitHub. Es una forma de conservar y compartir el trabajo; no significa que la aplicación ya esté publicada.",
        "Después desplegamos una versión en un servicio de hosting. Si primero creamos una preview, podemos compartirla, probarla y corregir problemas antes de pasar a producción. En proyectos pequeños, estos pasos pueden ser mucho más directos.",
        "Finalmente publicamos la versión para los visitantes y volvemos a comprobar que funcione. **Lo que vemos localmente y lo que está publicado son versiones que tenemos que mantener en sintonía**, no la misma pantalla conectada mágicamente.",
        "GitHub, Vercel, Supabase y las otras herramientas mencionadas son ejemplos, no requisitos universales. Entender qué papel cumple cada pieza nos ayuda a decidir qué necesitamos, pedir cambios con más claridad y reconocer qué está haciendo un agente cuando desarrolla con nosotros."
      ],
      "en": [
        "Back to our portfolio. We start with a folder of files, change the code—ourselves or with a coding agent—and view the result in a browser through a local server.",
        "We can keep the code and its history in a **repository**, for example on GitHub. That helps us preserve and share the work; it doesn’t mean the app is already published.",
        "Next, we deploy a version to a hosting service. If we create a preview first, we can share it, test it and fix problems before releasing to production. Small projects may follow a much more direct route.",
        "Finally, we release the version for visitors and check it again. **The local and published sites are versions we need to keep in sync**, rather than one screen that updates everywhere automatically.",
        "GitHub, Vercel, Supabase and the other tools mentioned here are examples, not universal requirements. Understanding each piece’s role helps us choose what we need, ask for changes more clearly, and follow what an agent is doing as it builds with us."
      ]
    },
    "emphasizedParagraphs": {
      "es": [
        0,
        1,
        2,
        3,
        4
      ],
      "en": [
        0,
        1,
        2,
        3,
        4
      ]
    },
    "softwareDiagram": "overview"
  }
];
