import type { Locale } from '@/data/types';

type Localized<T> = Record<Locale, T>;
export interface ToolExample {
  name: string;
  category: string;
  description: Localized<string>;
  officialUrl: string;
  screenshot?: string;
  verifiedOn: string;
  pricing?: { description: Localized<string>; sourceUrl: string; verifiedOn: string };
}
export interface LearningSection {
  id: string;
  title: Localized<string>;
  paragraphs: Localized<string[]>;
  modelGroups?: { title: Localized<string>; items: { name: string; description: Localized<string>; url: string }[] }[];
  modelGroupsVerifiedOn?: string;
  paragraphHeading?: Localized<string>;
  paragraphHeadings?: Localized<Record<string, string>>;
  visual?: 'hierarchy' | 'phases' | 'request' | 'ecosystem-models' | 'ecosystem-platforms' | 'ecosystem-control' | 'ecosystem-connections';
  examples?: ToolExample[];
  experiments?: { date: string; notes: Localized<string> }[];
}
type LearningArticle = { slug: string; title: Localized<string>; summary: Localized<string> } & (
  { status: 'published'; sections: LearningSection[] } | { status: 'coming-soon' }
);
interface LearningPath {
  slug: string;
  title: Localized<string>;
  description: Localized<string>;
  articles: LearningArticle[];
}

export const learningPaths: LearningPath[] = [
  {
    "slug": "generative-ai",
    "title": {
      "en": "Generative AI",
      "es": "IA generativa"
    },
    "description": {
      "en": "Understand how generative models work and explore creative image workflows.",
      "es": "Entender cómo funcionan los modelos generativos y explorar flujos creativos de imagen."
    },
    "articles": [
      {
        "slug": "how-ai-works",
        "summary": {
          "en": "How models learn, use what they learned, and generate content.",
          "es": "Cómo aprenden los modelos, usan lo aprendido y generan contenido."
        },
        "title": {
          "en": "How Does AI Actually Work?",
          "es": "Qué es la IA y cómo funciona"
        },
        "status": "published",
        "sections": [
          {
            "id": "ai",
            "title": {
              "en": "What counts as AI?",
              "es": "¿Qué cuenta como IA?"
            },
            "paragraphs": {
              "en": [
                "**Artificial intelligence** is a broad field concerned with building systems that perform tasks such as recognizing speech, planning a route or generating an image. Some systems use hand-written rules. Others learn from examples.",
                "**Machine learning** is the second approach. Instead of writing a rule for every possible input, we define a task and use data to fit a model. **Deep learning** is a branch of machine learning that uses neural networks with many layers."
              ],
              "es": [
                "La **inteligencia artificial** es un campo amplio que busca construir sistemas capaces de reconocer voz, planificar rutas o generar imágenes. Algunos usan reglas escritas a mano. Otros aprenden a partir de ejemplos.",
                "El **aprendizaje automático** sigue este segundo enfoque. En lugar de escribir una regla para cada entrada posible, definimos una tarea y usamos datos para ajustar un modelo. El **aprendizaje profundo** es una rama que usa redes neuronales con muchas capas."
              ]
            },
            "visual": "hierarchy"
          },
          {
            "id": "networks",
            "title": {
              "en": "What is a neural network?",
              "es": "¿Qué es una red neuronal?"
            },
            "paragraphs": {
              "en": [
                "A **neural network** transforms numbers through layers. An image can start as pixel values. Each layer combines its inputs using **weights**, then applies a transformation before passing the result on.",
                "Weights are one kind of **parameter**. Together, the learned parameters determine how the network responds to a given input."
              ],
              "es": [
                "Una **red neuronal** transforma números a través de capas. Una imagen puede empezar como valores de píxeles. Cada capa combina sus entradas mediante **pesos**, aplica una transformación y pasa el resultado a la siguiente.",
                "Los pesos son un tipo de **parámetro**. En conjunto, los parámetros aprendidos determinan cómo responde la red ante una entrada."
              ]
            }
          },
          {
            "id": "training",
            "title": {
              "en": "Training and inference",
              "es": "Entrenamiento e inferencia"
            },
            "paragraphs": {
              "en": [
                "During **training**, the model makes predictions on examples. A loss function measures how far the predictions are from the objective. An optimizer adjusts the parameters to reduce that loss over many steps.",
                "During **inference**, the trained model receives a new input and uses those parameters to produce an output. An ordinary inference request does not update the weights."
              ],
              "es": [
                "Durante el **entrenamiento**, el modelo hace predicciones sobre ejemplos. Una función de pérdida mide cuánto se alejan del objetivo. Un optimizador ajusta los parámetros durante muchos pasos para reducir esa pérdida.",
                "Durante la **inferencia**, el modelo entrenado recibe una entrada nueva y usa esos parámetros para producir una salida. Una consulta de inferencia habitual no actualiza los pesos."
              ]
            },
            "visual": "phases"
          },
          {
            "id": "generation",
            "title": {
              "en": "What makes AI generative?",
              "es": "¿Qué hace generativa a una IA?"
            },
            "paragraphs": {
              "en": [
                "A **generative model** learns patterns in data and uses them to produce content, such as text, images or audio. A language model can generate text by predicting one token at a time. An image diffusion model can build an image by gradually removing noise.",
                "The **prompt** guides generation during inference. The output also depends on the model and how it samples possible results, so the same prompt can lead to different outputs."
              ],
              "es": [
                "Un **modelo generativo** aprende patrones de los datos y los usa para producir contenido, como texto, imágenes o audio. Un modelo de lenguaje puede generar texto prediciendo un token a la vez. Un modelo de difusión puede construir una imagen al quitar ruido de manera gradual.",
                "El **prompt** guía la generación durante la inferencia. La salida también depende del modelo y de cómo selecciona entre resultados posibles, así que un mismo prompt puede dar resultados distintos."
              ]
            }
          }
        ]
      },
      {
        "slug": "ecosystem",
        "summary": {
          "en": "How models, platforms, APIs and workflows fit together.",
          "es": "Cómo se conectan los modelos, las plataformas, las API y los flujos de trabajo."
        },
        "title": {
          "en": "Mapping the Generative AI Ecosystem",
          "es": "Mapa del ecosistema de IA generativa"
        },
        "status": "published",
        "sections": [
          {
            "id": "generative-ai",
            "title": {
              "es": "Qué es la IA generativa",
              "en": "What is generative AI?"
            },
            "paragraphs": {
              "es": [
                "La IA generativa es un tipo de inteligencia artificial enfocada en producir contenido (texto, imágenes, video o audio) a partir de patrones aprendidos durante su entrenamiento."
              ],
              "en": [
                "Generative AI creates content, from text and images to video and audio, drawing on patterns it has learned during training."
              ]
            }
          },
          {
            "id": "models",
            "title": {
              "en": "Models",
              "es": "Modelos"
            },
            "paragraphs": {
              "en": [
                "A model brings together two things: the way an AI system processes information and what it has learned through training.",
                "Think of models as chefs. They trained at different schools, learned different techniques, and worked with different recipes and ingredients. Ask them all to make the same dish, and each will bring something different to the table.",
                "AI developers take a similar range of approaches, building, training and releasing models with different strengths and specialities. Those choices shape how a model responds to our instructions, what it produces, and the computing resources we need to run it."
              ],
              "es": [
                "La forma en la que una IA procesa información y los patrones que aprendió durante su entrenamiento se combinan en lo que hoy llamamos un modelo.",
                "Podemos pensar en los modelos como diferentes cocineros: cada uno aprendió en escuelas diferentes, con distintas recetas, técnicas e ingredientes. Aunque les pidamos preparar el mismo plato, los resultados van a ser diferentes.",
                "De manera similar, distintos desarrolladores crean, entrenan y publican modelos con diferentes características, capacidades y especializaciones. Su diseño y entrenamiento influyen en cómo interpretan nuestras instrucciones, en los resultados que generan, y en los recursos de los que necesitamos disponer para poder ponerlos a trabajar para nosotros."
              ]
            }
          },
          {
            "id": "model-requirements",
            "title": {
              "es": "Qué necesita un modelo para trabajar",
              "en": "What does a model need to run?"
            },
            "paragraphs": {
              "es": [
                "Para generar algo que nos resulte útil, necesitamos darle una entrada que lo guíe. En muchos modelos generativos usamos instrucciones de texto, llamadas prompts. Según el modelo, también podemos aportar imágenes, audio u otras referencias.",
                "Además, el modelo necesita software compatible que lo ponga en funcionamiento y una computadora con suficiente memoria y capacidad de cómputo para realizar los cálculos. Algunos modelos pueden correr en un procesador común (CPU); otros necesitan, o funcionan mucho más rápido con, una placa gráfica (GPU). Los recursos necesarios dependen del modelo y de lo que le pidamos generar.",
                "Podemos ejecutarlo en nuestra propia computadora, si el modelo está disponible para descargar y tenemos los recursos necesarios, o usarlo a través de una plataforma que lo ejecuta en sus servidores. En ese caso, la capacidad de cómputo la aporta el servicio.",
                "Usar un modelo ya entrenado para generar un resultado se llama inferencia. No hace falta volver a entrenarlo cada vez que le hacemos un pedido."
              ],
              "en": [
                "To get a useful result, we need to give the model something to work with. For many generative models, that means written instructions, known as prompts. Depending on the model, we can also provide images, audio or other reference material.",
                "The model also needs compatible software and a computer with enough memory and processing power to carry out the calculations. Some models can run on a standard processor (CPU); others require a graphics processor (GPU), or run much faster with one. The resources needed depend on the model and what we ask it to generate.",
                "If a model is available to download and our computer can handle it, we can run it locally. Alternatively, we can use a platform that runs it on its own servers. In that case, the service provides the computing power.",
                "Using a trained model to generate a result is called inference. It does not need to be trained again every time we make a request."
              ]
            },
            "paragraphHeading": {
              "es": "Una instrucción.",
              "en": "An instruction."
            },
            "paragraphHeadings": {
              "es": {
                "1": "Un lugar para trabajar."
              },
              "en": {
                "1": "Somewhere to run."
              }
            }
          },
          {
            "id": "popular-models",
            "title": {
              "es": "Modelos más conocidos",
              "en": "Well-known models"
            },
            "paragraphs": {
              "es": [
                "Google desarrolla distintas familias de modelos generativos, como Gemini para tareas con texto y otros tipos de contenido, Nano Banana para generar y editar imágenes, y Veo para generar video. Cada familia tiene distintas versiones y capacidades."
              ],
              "en": [
                "Google develops several families of generative models, including Gemini for working with text and other types of content, Nano Banana for generating and editing images, and Veo for video generation. Each family includes versions with different capabilities."
              ]
            },
            "visual": "ecosystem-models",
            "paragraphHeading": {
              "es": "Modelos de Google",
              "en": "Google models"
            },
            "modelGroups": [
              {
                "title": {
                  "es": "Imágenes",
                  "en": "Images"
                },
                "items": [
                  {
                    "name": "Nano Banana 2.1",
                    "description": {
                      "es": "Generación y edición de imágenes. Figura entre las incorporaciones más recientes de la familia Gemini Image.",
                      "en": "Image generation and editing; one of the latest additions to the Gemini Image family."
                    },
                    "url": "https://deepmind.google/models/model-cards/"
                  },
                  {
                    "name": "Nano Banana Pro",
                    "description": {
                      "es": "Generación y edición con énfasis en precisión y control. También se conoce como Gemini 3 Pro Image.",
                      "en": "Image generation and editing with an emphasis on precision and control. Also known as Gemini 3 Pro Image."
                    },
                    "url": "https://deepmind.google/models/gemini-image/"
                  },
                  {
                    "name": "Nano Banana 2",
                    "description": {
                      "es": "Generación y edición rápidas; su nombre técnico es Gemini 3.1 Flash Image.",
                      "en": "Fast image generation and editing, also called Gemini 3.1 Flash Image."
                    },
                    "url": "https://deepmind.google/models/gemini-image/"
                  },
                  {
                    "name": "Nano Banana 2 Lite",
                    "description": {
                      "es": "Una variante orientada a mayor velocidad y menor costo.",
                      "en": "A variant designed for higher speed and lower cost."
                    },
                    "url": "https://deepmind.google/models/gemini-image/"
                  },
                  {
                    "name": "Imagen 4",
                    "description": {
                      "es": "Otra familia de Google especializada en generación de imágenes.",
                      "en": "Another Google model family focused on image generation."
                    },
                    "url": "https://deepmind.google/models/model-cards/"
                  }
                ]
              },
              {
                "title": {
                  "es": "Video",
                  "en": "Video"
                },
                "items": [
                  {
                    "name": "Veo 3.1",
                    "description": {
                      "es": "Generación de video con audio. La familia también incluye una variante Lite.",
                      "en": "Video generation with audio. The family also includes a Lite variant."
                    },
                    "url": "https://deepmind.google/models/veo/"
                  },
                  {
                    "name": "Gemini Omni 1.2 Flash",
                    "description": {
                      "es": "Generación de video guiada por referencias que pueden combinar texto, imágenes, audio y video.",
                      "en": "Video generation guided by references combining text, images, audio and video."
                    },
                    "url": "https://deepmind.google/models/gemini-omni/"
                  }
                ]
              },
              {
                "title": {
                  "es": "Voz y audio",
                  "en": "Speech and audio"
                },
                "items": [
                  {
                    "name": "Gemini 3.8 Audio",
                    "description": {
                      "es": "Variantes Live para interacción por voz y TTS para convertir texto en voz.",
                      "en": "Live variants for voice interaction and TTS variants for turning text into speech."
                    },
                    "url": "https://deepmind.google/models/gemini-audio/"
                  }
                ]
              },
              {
                "title": {
                  "es": "Música",
                  "en": "Music"
                },
                "items": [
                  {
                    "name": "Lyria 3.5",
                    "description": {
                      "es": "Generación de música y audio musical.",
                      "en": "Music and musical audio generation."
                    },
                    "url": "https://deepmind.google/models/lyria/"
                  }
                ]
              },
              {
                "title": {
                  "es": "Texto, código y comprensión multimodal",
                  "en": "Text, code and multimodal understanding"
                },
                "items": [
                  {
                    "name": "Gemini 4",
                    "description": {
                      "es": "Familia generalista para tareas como escribir, programar y trabajar con distintos tipos de información. Incluye Neon, Hydrogen, Carbon y Argon.",
                      "en": "A general-purpose family for writing, coding and working with different types of information. Includes Neon, Hydrogen, Carbon and Argon."
                    },
                    "url": "https://deepmind.google/models/model-cards/"
                  }
                ]
              },
              {
                "title": {
                  "es": "Mundos interactivos",
                  "en": "Interactive worlds"
                },
                "items": [
                  {
                    "name": "Genie 4",
                    "description": {
                      "es": "Generación y exploración de entornos interactivos.",
                      "en": "Generating and exploring interactive environments."
                    },
                    "url": "https://deepmind.google/models/genie/"
                  }
                ]
              }
            ],
            "modelGroupsVerifiedOn": "2026-11-21"
          },
          {
            "id": "platforms",
            "title": {
              "en": "Platforms",
              "es": "Plataformas"
            },
            "paragraphs": {
              "en": [
                "Platforms are the apps and services where we use models. They provide the interface for writing a prompt, adding references and working with the result.",
                "Some offer their own models. Others bring together models from different developers. One model can be available through several platforms."
              ],
              "es": [
                "Las plataformas son las aplicaciones y los servicios donde usamos los modelos. Ofrecen la interfaz para escribir un prompt, agregar referencias y trabajar con el resultado.",
                "Algunas ofrecen modelos propios. Otras reúnen modelos de distintos desarrolladores. Un mismo modelo puede estar disponible en varias plataformas."
              ]
            },
            "visual": "ecosystem-platforms"
          },
          {
            "id": "control",
            "title": {
              "en": "How much control do we have?",
              "es": "¿Cuánto control tenemos?"
            },
            "paragraphs": {
              "en": [
                "Think of control as a spectrum. At one end, we describe what we want. At the other, we assemble the steps that produce it.",
                "These levels are a guide. The same platform can offer different levels of control depending on the tool and mode you use."
              ],
              "es": [
                "Podemos pensar el control como un espectro. En un extremo describimos lo que queremos. En el otro armamos los pasos para producirlo.",
                "Estos niveles son orientativos. Una misma plataforma puede ofrecer distintos grados de control según la herramienta y el modo que uses."
              ]
            },
            "visual": "ecosystem-control"
          },
          {
            "id": "connections",
            "title": {
              "en": "How they connect",
              "es": "Cómo se relacionan"
            },
            "paragraphs": {
              "en": [
                "One platform can offer several models, and one model can appear on several platforms. The map below shows a small set of verified connections.",
                "Google develops Veo and also offers Flow to use it. Kling names both a model family and its platform. A shared name can refer to different parts of the same ecosystem."
              ],
              "es": [
                "Una plataforma puede ofrecer varios modelos, y un modelo puede aparecer en varias plataformas. El mapa muestra un grupo pequeño de conexiones verificadas.",
                "Google desarrolla Veo y también ofrece Flow para usarlo. Kling nombra tanto una familia de modelos como su plataforma. Un mismo nombre puede referirse a distintas partes del ecosistema."
              ]
            },
            "visual": "ecosystem-connections"
          }
        ]
      },
      {
        "slug": "image-generation",
        "summary": {
          "en": "What happens between a text prompt and a generated image.",
          "es": "Qué sucede entre un prompt de texto y una imagen generada."
        },
        "title": {
          "en": "How AI Image Generation Works",
          "es": "Cómo funciona la generación de imágenes con IA"
        },
        "status": "coming-soon"
      },
      {
        "slug": "ways-to-generate-images",
        "summary": {
          "en": "Generate images in apps, in the cloud, or on your own computer.",
          "es": "Cómo generar imágenes en plataformas, en la nube o en tu computadora."
        },
        "title": {
          "en": "Ways to Generate Images",
          "es": "Formas de generar imágenes"
        },
        "status": "coming-soon"
      },
      {
        "slug": "hardware",
        "summary": {
          "en": "What CPU, GPU, RAM and VRAM do when you run a model.",
          "es": "Qué hacen la CPU, la GPU, la RAM y la VRAM al ejecutar un modelo."
        },
        "title": {
          "en": "Understanding AI Hardware",
          "es": "Entender el hardware para IA"
        },
        "status": "coming-soon"
      },
      {
        "slug": "workflows",
        "summary": {
          "en": "Connect nodes to build and reuse image generation workflows.",
          "es": "Cómo conectar nodos para armar y reutilizar flujos de generación de imágenes."
        },
        "title": {
          "en": "Building Generative AI Workflows",
          "es": "Cómo armar flujos de IA generativa"
        },
        "status": "coming-soon"
      },
      {
        "slug": "experiments",
        "summary": {
          "en": "Hands-on tests with models, workflows and local performance.",
          "es": "Pruebas prácticas con modelos, flujos de trabajo y rendimiento local."
        },
        "title": {
          "en": "Experiments & Findings",
          "es": "Experimentos y hallazgos"
        },
        "status": "coming-soon"
      }
    ]
  },
  {
    "slug": "ai-assisted-development",
    "title": {
      "en": "AI-Assisted Development",
      "es": "Desarrollo asistido por IA"
    },
    "description": {
      "en": "Understand how software works and learn to build applications with AI assistance.",
      "es": "Entender cómo funciona el software y aprender a construir aplicaciones con ayuda de IA."
    },
    "articles": [
      {
        "slug": "software-development",
        "summary": {
          "en": "How languages, runtimes and libraries work together.",
          "es": "Cómo se combinan los lenguajes, los entornos de ejecución y las bibliotecas."
        },
        "title": {
          "en": "Understanding Software Development",
          "es": "Entender el desarrollo de software"
        },
        "status": "coming-soon"
      },
      {
        "slug": "developer-tools",
        "summary": {
          "en": "What terminals, editors, APIs and SDKs are used for.",
          "es": "Para qué sirven las terminales, los editores, las API y los SDK."
        },
        "title": {
          "en": "Understanding Developer Tools: Apps, CLIs, IDEs & SDKs",
          "es": "Herramientas de desarrollo: apps, CLI, IDE y SDK"
        },
        "status": "coming-soon"
      },
      {
        "slug": "how-web-applications-work",
        "summary": {
          "en": "Follow a request from the browser to the server and back.",
          "es": "El recorrido de una solicitud desde el navegador al servidor y de vuelta."
        },
        "title": {
          "en": "How Web Applications Actually Work",
          "es": "Cómo funcionan las aplicaciones web"
        },
        "status": "published",
        "sections": [
          {
            "id": "parts",
            "title": {
              "en": "Frontend, backend, client and server",
              "es": "Frontend, backend, cliente y servidor"
            },
            "paragraphs": {
              "en": [
                "The **frontend** is the part you see and interact with. In a web app, the browser runs the interface and can update it as you type, click or navigate.",
                "The browser is a **client** when it requests something. A **server** receives the request and sends a response. The **backend** is the application code on that side that can check permissions, apply rules or work with stored data."
              ],
              "es": [
                "El **frontend** es la parte que ves y con la que interactuás. En una aplicación web, el navegador ejecuta la interfaz y puede actualizarla cuando escribís, hacés clic o navegás.",
                "El navegador actúa como **cliente** cuando pide algo. Un **servidor** recibe el pedido y devuelve una respuesta. El **backend** es el código de ese lado que puede verificar permisos, aplicar reglas o trabajar con datos guardados."
              ]
            }
          },
          {
            "id": "request",
            "title": {
              "en": "Follow an HTTP request",
              "es": "Seguí una solicitud HTTP"
            },
            "paragraphs": {
              "en": [
                "**HTTP** defines how the client describes what it wants and how the server replies. A request has a method, a destination, headers and sometimes a body. A response has a status, headers and sometimes a body.",
                "For a remote domain, the browser normally uses **DNS** to find an address and connects to the server. **HTTPS** protects the communication in transit. The example below follows a note from the browser to the server and back."
              ],
              "es": [
                "**HTTP** define cómo el cliente expresa lo que quiere y cómo responde el servidor. Una solicitud tiene un método, un destino, encabezados y, a veces, un cuerpo. Una respuesta tiene un estado, encabezados y, a veces, un cuerpo.",
                "Para un dominio remoto, el navegador normalmente usa **DNS** para encontrar una dirección y se conecta al servidor. **HTTPS** protege la comunicación en tránsito. El ejemplo sigue una nota desde el navegador hasta el servidor y de vuelta."
              ]
            },
            "visual": "request"
          },
          {
            "id": "local",
            "title": {
              "en": "Localhost and ports",
              "es": "Localhost y puertos"
            },
            "paragraphs": {
              "en": [
                "**Localhost** points back to your own computer. When you open http://localhost:3000, the browser looks for a server listening on port 3000 on that machine.",
                "A **port** lets different services listen on the same address. You could run a frontend on port 3000 and a separate API on port 4000."
              ],
              "es": [
                "**Localhost** apunta a tu propia computadora. Al abrir http://localhost:3000, el navegador busca un servidor que escuche en el puerto 3000 de ese equipo.",
                "Un **puerto** permite que distintos servicios escuchen en una misma dirección. Podrías tener un frontend en el puerto 3000 y una API separada en el 4000."
              ]
            }
          },
          {
            "id": "storage",
            "title": {
              "en": "Where does information go when you save?",
              "es": "¿Dónde queda lo que guardás?"
            },
            "paragraphs": {
              "en": [
                "A shared notes app can send a note to the backend, which validates and stores it. The server can read it later when you return or sign in from another device.",
                "A **database** is one option for persistence in that architecture. A server can also return a static file or compute an answer without querying a database. Browser storage can keep data on the current device."
              ],
              "es": [
                "Una app de notas compartidas puede mandar la nota al backend, que la valida y la guarda. El servidor puede leerla más tarde cuando volvés o entrás desde otro dispositivo.",
                "Una **base de datos** es una opción para conservar datos en esa arquitectura. Un servidor también puede devolver un archivo estático o calcular una respuesta sin consultar una base de datos. El almacenamiento del navegador puede guardar datos en el dispositivo actual."
              ]
            }
          }
        ]
      },
      {
        "slug": "web-fundamentals",
        "summary": {
          "en": "What runs in the browser, what runs in Node.js, and where React fits.",
          "es": "Qué se ejecuta en el navegador, qué se ejecuta en Node.js y dónde entra React."
        },
        "title": {
          "en": "JavaScript, Node.js & Web Fundamentals",
          "es": "JavaScript, Node.js y fundamentos web"
        },
        "status": "coming-soon"
      },
      {
        "slug": "data-flow",
        "summary": {
          "en": "How apps move and store data across screens, sessions and users.",
          "es": "Cómo circulan y se guardan los datos entre pantallas, sesiones y usuarios."
        },
        "title": {
          "en": "How Data Flows Through Applications",
          "es": "Cómo circulan los datos en una aplicación"
        },
        "status": "coming-soon"
      },
      {
        "slug": "servers-apis-websockets",
        "summary": {
          "en": "How REST APIs and WebSockets exchange data.",
          "es": "Cómo intercambian datos las API REST y los WebSockets."
        },
        "title": {
          "en": "Working with Servers, APIs & WebSockets",
          "es": "Servidores, API y WebSockets"
        },
        "status": "coming-soon"
      },
      {
        "slug": "ai-coding-tools",
        "summary": {
          "en": "How to work with coding assistants, agents and tool integrations.",
          "es": "Cómo trabajar con asistentes de programación, agentes e integraciones."
        },
        "title": {
          "en": "AI Coding Tools & Workflows",
          "es": "Herramientas y flujos de programación con IA"
        },
        "status": "coming-soon"
      },
      {
        "slug": "production",
        "summary": {
          "en": "What it takes to publish an app you built locally.",
          "es": "Qué hace falta para publicar una aplicación que desarrollaste en local."
        },
        "title": {
          "en": "From Local Development to Production",
          "es": "Del desarrollo local a producción"
        },
        "status": "coming-soon"
      },
      {
        "slug": "reliable-products",
        "summary": {
          "en": "Debugging, testing, accessibility, security and performance.",
          "es": "Depuración, pruebas, accesibilidad, seguridad y rendimiento."
        },
        "title": {
          "en": "Building Reliable Products",
          "es": "Cómo construir productos confiables"
        },
        "status": "coming-soon"
      },
      {
        "slug": "projects",
        "summary": {
          "en": "What I built, what went wrong, and what I learned.",
          "es": "Qué construí, qué problemas aparecieron y qué aprendí."
        },
        "title": {
          "en": "Projects & Experiments",
          "es": "Proyectos y experimentos"
        },
        "status": "coming-soon"
      }
    ]
  }
];
