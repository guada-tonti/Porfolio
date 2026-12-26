import { softwareDevelopmentSections } from './softwareDevelopment';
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
  workflow?: {
    tools: string;
    steps: { instruction: Localized<string>; prompt: Localized<string>; image?: { src: string; alt: Localized<string>; width: number; height: number }; afterImage?: Localized<string> }[];
  };
  illustratedGroups?: { start: number; end: number; cropTopPercent?: number; cropBottomPercent?: number; image: { src: string; alt: Localized<string>; width: number; height: number } }[];
  projectExplorer?: boolean;
  developmentGuide?: 'tools' | 'terms';
  softwareDiagram?: 'project' | 'access' | 'request' | 'ports' | 'hosting' | 'environments' | 'platform-roles' | 'platform-connections' | 'google-login' | 'overview';
  references?: { title: Localized<string>; url: string }[];
  modelGroupsVerifiedOn?: string;
  paragraphLists?: Partial<Localized<Record<string, { label: string; text: string; emphasis?: string; image?: { src: string; alt: string; width: number; height: number } }[]>>>;
  emphasizedParagraphs?: Partial<Localized<number[]>>;
  paragraphImages?: Record<string, { src: string; alt: Localized<string>; width: number; height: number }>;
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
        "slug": "ecosystem",
        "summary": {
          "en": "How models, platforms and workflows fit together.",
          "es": "Cómo se conectan los modelos, las plataformas y los flujos de trabajo."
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
              "es": "Qué es un modelo"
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
                "Para generar algo que nos resulte útil, necesitamos darle una entrada que lo guíe. En muchos modelos generativos usamos instrucciones de texto, llamadas prompts. Según el modelo, también podemos aportar imágenes, audio u otras referencias. El cocinero recibe un pedido de una mesa y en base a eso se pone a trabajar.",
                "Del mismo modo que nuestro cocinero necesita una cocina equipada los modelos necesitan una computadora con suficiente memoria y capacidad de cómputo para realizar los cálculos",
                "Un modelo de IA contiene una gran cantidad de parámetros numéricos cuyos valores se ajustaron durante su entrenamiento. Estos parámetros representan parte de lo que el modelo aprendió.",
                "Cuando le pedimos que genere una imagen, un texto o un video, el modelo utiliza esos valores para realizar una enorme cantidad de operaciones matemáticas hasta producir un resultado.",
                "Para que esto suceda, el modelo necesita **hardware adecuado**, es decir, buenos componentes físicos en la computadora:",
                "Y también necesitamos **software,** el programa encargado de organizar esas operaciones y aprovechar el hardware disponible."
              ],
              "en": [
                "To get a useful result, we need to give the model an input that guides it. With many generative models, we use written instructions called prompts. Depending on the model, we can also provide images, audio or other references. Our chef gets an order from a table and uses it to get to work.",
                "Just as our chef needs a well-equipped kitchen, models need a computer with enough memory and processing power to do the calculations.",
                "An AI model contains a large number of numerical parameters whose values were adjusted during training. These parameters represent part of what the model learned.",
                "When we ask it to generate an image, text or video, the model uses those values to perform a huge number of mathematical operations until it produces a result.",
                "For this to happen, the model needs **the right hardware**, meaning the physical components inside the computer:",
                "We also need **software:** the program that organizes those operations and makes use of the available hardware."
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
                "1": "A place to work."
              }
            },
            "paragraphLists": {
              "es": {
                "4": [
                  {
                    "label": "Almacenamiento (SSD o disco rígido):",
                    "text": "La despensa donde almacenamos todos los archivos que componen el modelo de manera persistente. Los archivos permanecen ahí, incluso cuando la computadora está apagada. En nuestras computadoras podemos clasificar el almacenamiento según dos características independientes: la tecnología que utiliza (SSD o HDD) y su ubicación (interna o externa).",
                    "image": {
                      "src": "/images/learning/storage-internal-external-v2.png",
                      "alt": "Comparación de almacenamiento interno y externo: discos HDD y unidades SSD, con ejemplos de su ubicación y conexión.",
                      "width": 2630,
                      "height": 1056
                    }
                  },
                  {
                    "label": "Memoria (RAM o VRAM):",
                    "text": "La mesada donde se cargan temporalmente los datos que necesitamos tener disponibles y a mano mientras el modelo trabaja. Es mucho más rápida que el almacenamiento y su espacio se ocupa y se libera según las necesidades de los programas que estamos utilizando en ese momento. Podemos distinguir entre la memoria RAM, utilizada por el procesador principal (CPU), y la memoria VRAM, destinada al procesador gráfico (GPU). En algunas computadoras, ambos procesadores comparten una misma memoria, conocida como memoria unificada."
                  },
                  {
                    "label": "Capacidad de cómputo (CPU o GPU):",
                    "text": "Los procesadores. Es el hardware encargado de realizar las operaciones matemáticas que necesita el modelo para generar un resultado. Dos tipos de procesadores especialmente relevantes para estas tareas son: la CPU, diseñada para resolver una gran variedad de tareas, y la GPU, diseñada originalmente para procesar gráficos y especialmente eficiente para realizar grandes cantidades de cálculos en simultáneo. Esta última característica hace que las GPU sean particularmente útiles para ejecutar modelos de inteligencia artificial."
                  }
                ]
              },
              "en": {
                "4": [
                  {
                    "label": "Storage (SSD or hard drive):",
                    "text": "The pantry where all the files that make up the model are stored long-term. The files stay there even when the computer is turned off. We can describe computer storage in two independent ways: the technology it uses (SSD or HDD) and where it is located (internal or external).",
                    "image": {
                      "src": "/images/learning/storage-internal-external-en.webp",
                      "alt": "Internal and external storage: HDDs and SSDs, with examples of where they are installed and how they connect.",
                      "width": 1978,
                      "height": 795
                    }
                  },
                  {
                    "label": "Memory (RAM or VRAM):",
                    "text": "The countertop where data is temporarily placed so it is readily available while the model works. Memory is much faster than storage, and space is allocated and freed up as the programs we are using need it. RAM is used by the main processor (CPU), while VRAM is used by the graphics processor (GPU). On some computers, both processors share a pool of memory called unified memory."
                  },
                  {
                    "label": "Processing power (CPU or GPU):",
                    "text": "The processors. This is the hardware that performs the mathematical operations a model needs to produce a result. Two types of processors are especially relevant here: the CPU, which is designed to handle a wide range of tasks, and the GPU, which was originally designed for graphics and is particularly good at running large numbers of calculations at the same time. That makes GPUs especially useful for running AI models."
                  }
                ]
              }
            },
            "emphasizedParagraphs": {
              "es": [
                5
              ],
              "en": [
                5
              ]
            }
          },
          {
            "id": "where-to-use-models",
            "title": {
              "es": "Dónde podemos usar un modelo",
              "en": "Where can we use a model?"
            },
            "paragraphs": {
              "es": [
                "La buena noticia es que no necesariamente tenemos que disponer de una computadora potente para utilizar modelos de inteligencia artificial. Podemos aportar nuestros propios recursos o utilizar los de terceros a través de internet.",
                "**De manera local, si contamos con el hardware suficiente.** Podemos descargar los modelos que estén disponibles para este tipo de uso y ejecutarlos en nuestra propia computadora, siempre que contemos con el hardware y el software necesarios. Esto nos permite tener mayor control sobre el entorno de trabajo, pero puede requerir una inversión en equipamiento.",
                "**Alquilando recursos en la nube.** Si nuestra computadora no tiene los recursos necesarios, podemos alquilar capacidad de cómputo, memoria y almacenamiento a través de internet. Plataformas como Runpod nos permiten instalar software y ejecutar modelos en equipos potentes sin tener que comprarlos. Podemos elegir la configuración según lo que necesite cada modelo.",
                "**A través de plataformas de IA.** Es la modalidad más común y, en muchos casos, la más práctica. Podemos pagar una suscripción mensual o pagar según el consumo para utilizar modelos que ya están instalados y funcionando en la infraestructura de una empresa. Cuando utilizamos servicios como ChatGPT o Gemini, enviamos nuestras instrucciones a través de internet y recibimos los resultados."
              ],
              "en": [
                "The good news is that we don’t necessarily need a powerful computer to use AI models. We can run them on our own hardware or access someone else’s computing resources over the internet.",
                "**Locally, if our hardware can handle it.** We can download models that are available for local use and run them on our own computer, provided we have the right hardware and software. This gives us more control over the setup, but may mean investing in equipment.",
                "**By renting cloud computing resources.** If our computer can’t handle the workload, we can rent processing power, memory and storage over the internet. Platforms such as Runpod let us install software and run models on powerful machines without having to buy them, choosing a hardware configuration that meets each model’s needs.",
                "**Through AI platforms.** This is the most common approach and often the most practical. A monthly subscription or usage-based payment gives us access to models that a company has already set up and runs on its own infrastructure. When we use services such as ChatGPT or Gemini, we send our instructions over the internet and receive the results."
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
            "illustratedGroups": [
              {
                "start": 1,
                "end": 2,
                "image": {
                  "src": "/images/learning/ai-local.png",
                  "width": 1254,
                  "height": 1254,
                  "alt": {
                    "es": "Una persona ejecutando un modelo de IA en su propia computadora.",
                    "en": "A person running an AI model on their own computer."
                  }
                },
                "cropBottomPercent": 18,
                "cropTopPercent": 17.5
              },
              {
                "start": 2,
                "end": 3,
                "image": {
                  "src": "/images/learning/ai-cloud.png",
                  "width": 1254,
                  "height": 1254,
                  "alt": {
                    "es": "Una persona accediendo desde su computadora a recursos de cómputo en la nube.",
                    "en": "A person accessing cloud computing resources from their computer."
                  }
                },
                "cropBottomPercent": 13,
                "cropTopPercent": 19.4
              },
              {
                "start": 3,
                "end": 4,
                "image": {
                  "src": "/images/learning/ai-platforms.png",
                  "width": 1254,
                  "height": 1254,
                  "alt": {
                    "es": "Una persona utilizando modelos a través de ChatGPT, Gemini y Claude.",
                    "en": "A person using models through ChatGPT, Gemini and Claude."
                  }
                },
                "cropBottomPercent": 13,
                "cropTopPercent": 13.2
              }
            ]
          },
          {
            "id": "platforms",
            "title": {
              "es": "Plataformas de IA",
              "en": "AI platforms"
            },
            "paragraphs": {
              "en": [
                "Platforms are the websites and apps where we can use models, usually through a monthly subscription. They provide the interface for writing a prompt, adding references and working with the result.",
                "Some offer their own models. Others bring together models from different developers. One model can be available through several platforms."
              ],
              "es": [
                "Las plataformas son los sitios y aplicaciones donde podemos usar los modelos, generalmente pagando una suscripción mensual. Ofrecen la interfaz para escribir un prompt, agregar referencias y trabajar con el resultado.",
                "Algunas ofrecen modelos propios. Otras reúnen modelos de distintos desarrolladores. Un mismo modelo puede estar disponible en varias plataformas."
              ]
            },
            "visual": "ecosystem-platforms"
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
      // Official guidance reviewed on 2026-12-25; examples are original.
      {
        "slug": "tips-and-tricks",
        "title": {
          "es": "Tips and tricks",
          "en": "Tips and tricks"
        },
        "summary": {
          "es": "Prompts claros, consistencia visual y cómo elegir el modelo adecuado.",
          "en": "Clear prompts, visual consistency and choosing the right model."
        },
        "status": "published",
        "sections": [
          {
            "id": "writing-prompts",
            "title": {
              "es": "Cómo escribir un prompt",
              "en": "How to write a prompt"
            },
            "paragraphs": {
              "es": [
                "Describí el sujeto, la acción, el entorno, el encuadre y la luz. Usá frases claras y detalles concretos. Después, ajustá una cosa por vez. Si generás video desde una imagen, enfocá el prompt en el movimiento: la imagen ya aporta la apariencia.",
                "**Ejemplo:** «Fotografía editorial de una zapatilla verde sobre una mesa de cemento. Vista lateral, luz suave desde la izquierda y fondo gris. Dejá espacio libre a la derecha para un título»."
              ],
              "en": [
                "Describe the subject, action, setting, framing and light. Use clear sentences and concrete details. Then refine one thing at a time. When generating video from an image, focus the prompt on motion: the image already provides the appearance.",
                "**Example:** “An editorial photograph of a green sneaker on a concrete table. Side view, soft light from the left and a gray background. Leave empty space on the right for a headline.”"
              ]
            },
            "emphasizedParagraphs": {
              "es": [
                1
              ],
              "en": [
                1
              ]
            },
            "references": [
              {
                "title": {
                  "es": "Google — Buenas prácticas para generar imágenes",
                  "en": "Google — Image generation best practices"
                },
                "url": "https://ai.google.dev/gemini-api/docs/image-generation#best-practices"
              },
              {
                "title": {
                  "es": "Google — Prompts para generar video desde una imagen",
                  "en": "Google — Prompting for image-to-video"
                },
                "url": "https://docs.cloud.google.com/gemini/platform/models/video/best-practice#image-to-video"
              }
            ]
          },
          {
            "id": "visual-consistency",
            "title": {
              "es": "Cómo mantener la consistencia de personajes, marcas y entornos",
              "en": "How to keep characters, brands and environments consistent"
            },
            "paragraphs": {
              "es": [
                "Usá referencias del personaje, la marca y el entorno. Indicá qué tomar de cada imagen y qué debe conservarse. Reutilizalas y cambiá solo la acción o el encuadre. Ayudan a reducir variaciones, pero no las eliminan. Para un logo exacto, incorporá el archivo original en la edición final.",
                "**Ejemplo:** «Usá el personaje de la imagen 1, la zapatilla de la imagen 2 y el local de la imagen 3. Conservá rostro, ropa, colores y materiales. Cambiá solo la pose: ahora está sentada».",
                "Si querés crear un video en el que un personaje se mantenga consistente entre distintas escenas, prepará una character sheet como referencia visual. Es una imagen que reúne vistas del personaje de cuerpo entero de frente, de espalda y de ambos lados, junto con un primer plano de sus rasgos faciales. Reutilizala como referencia en cada escena para ayudar a conservar su apariencia."
              ],
              "en": [
                "Use references for the character, brand and environment. Explain what to take from each image and what must stay the same. Reuse them and change only the action or framing. They help reduce variation, but do not eliminate it. For an exact logo, add the original file in the final edit.",
                "**Example:** “Use the character from image 1, the sneaker from image 2 and the store from image 3. Preserve the face, clothing, colors and materials. Change only the pose: she is now sitting.”",
                "To keep a character consistent across different scenes in a video, prepare a character sheet as a visual reference. This is a single image showing full-body views from the front, back and both sides, together with a close-up of the facial features. Reuse it as a reference for each scene to help preserve the character’s appearance."
              ]
            },
            "paragraphImages": {
              "2": {
                "src": "/images/learning/character-sheet.webp",
                "alt": {
                  "es": "Character sheet de un chimpancé con casco y abrigo negros: vistas de frente y de espalda y primer plano de sus rasgos faciales.",
                  "en": "Character sheet of a chimpanzee wearing a black helmet and coat: front and back views and a close-up of the facial features."
                },
                "width": 1318,
                "height": 744
              }
            },
            "paragraphHeadings": {
              "es": { "2": "Character sheet" },
              "en": { "2": "Character sheet" }
            },
            "emphasizedParagraphs": {
              "es": [
                1
              ],
              "en": [
                1
              ]
            },
            "references": [
              {
                "title": {
                  "es": "OpenAI — Referencias y preservación de detalles",
                  "en": "OpenAI — References and preserving details"
                },
                "url": "https://developers.openai.com/api/docs/guides/image-prompting"
              },
              {
                "title": {
                  "es": "Google — Imágenes de referencia y consistencia",
                  "en": "Google — Reference images and consistency"
                },
                "url": "https://ai.google.dev/gemini-api/docs/image-generation#use-14-images"
              }
            ]
          },
          {
            "id": "choosing-a-model",
            "title": {
              "es": "Cómo elegir el modelo adecuado",
              "en": "How to choose the right model"
            },
            "paragraphs": {
              "es": [
                "Elegí según la tarea. Revisá si el modelo admite las entradas, referencias y opciones de edición que necesitás. Probá dos candidatos con el mismo encargo y compará fidelidad, tiempo y costo. Las funciones pueden variar según la versión y la plataforma.",
                "**Ejemplo:** Para animar una zapatilla ya aprobada, buscá un modelo de imagen a video, como una versión de Veo que admita un fotograma inicial. Para retocar esa imagen, elegí un modelo de imágenes con edición y referencias."
              ],
              "en": [
                "Choose for the task. Check whether the model supports the inputs, references and editing options you need. Test two candidates on the same brief and compare fidelity, time and cost. Features can vary by version and platform.",
                "**Example:** To animate an approved sneaker image, look for an image-to-video model, such as a version of Veo that supports a starting frame. To retouch that image, choose an image model with editing and reference support."
              ]
            },
            "emphasizedParagraphs": {
              "es": [
                1
              ],
              "en": [
                1
              ]
            },
            "references": [
              {
                "title": {
                  "es": "OpenAI — Selección y evaluación de modelos de imágenes",
                  "en": "OpenAI — Selecting and evaluating image models"
                },
                "url": "https://developers.openai.com/api/docs/guides/image-prompting"
              },
              {
                "title": {
                  "es": "Google — Modelos y capacidades de generación de video",
                  "en": "Google — Video generation models and capabilities"
                },
                "url": "https://docs.cloud.google.com/gemini/platform/models/veo/3-1-generate"
              }
            ]
          }
        ]
      },
      {
        "slug": "generative-ai-workflows",
        "title": {
          "es": "Workflows de IA Generativa",
          "en": "Generative AI Workflows"
        },
        "summary": {
          "es": "Flujos de trabajo y prompts para crear con IA generativa.",
          "en": "Practical workflows and prompts for creating with generative AI."
        },
        "status": "published",
        "sections": [
          {
            "id": "instagram-brand-video",
            "title": {
              "es": "Video de marca para Instagram",
              "en": "Brand video for Instagram"
            },
            "paragraphs": {
              "es": [],
              "en": []
            },
            "workflow": {
              "tools": "ChatGPT + Google Flow",
              "steps": [
                {
                  "instruction": {
                    "es": "Primer paso: En ChatGPT, adjuntar una imagen de tu producto y pegar este prompt:",
                    "en": "Step 1: In ChatGPT, attach a photo of your product and paste this prompt:"
                  },
                  "prompt": {
                    "es": "/create a storyboard for a 10-second brand video",
                    "en": "/create a storyboard for a 10-second brand video"
                  }
                },
                {
                  "instruction": {
                    "es": "Segundo paso: En Google Flow, crear un nuevo proyecto y seleccionar estas configuraciones:",
                    "en": "Step 2: In Google Flow, create a new project and select the settings shown below:"
                  },
                  "image": {
                    "src": "/images/learning/instagram-brand-video-flow-settings-v2.png",
                    "width": 628,
                    "height": 678,
                    "alt": {
                      "es": "Captura de las configuraciones de Google Flow para el video de marca.",
                      "en": "Google Flow settings for the brand video workflow."
                    }
                  },
                  "afterImage": {
                    "es": "Adjuntar el storyboard generado y pegar este prompt:",
                    "en": "Attach the generated storyboard and paste this prompt:"
                  },
                  "prompt": {
                    "es": "Genera un UGC basado en el storyboard adjunto para su venta en Instagram.",
                    "en": "Create a UGC-style video based on the attached storyboard to promote the product on Instagram."
                  }
                }
              ]
            }
          }
        ]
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
          "en": "From project files and localhost to GitHub, Vercel and Supabase, with a Google sign-in walkthrough.",
          "es": "De los archivos y localhost a GitHub, Vercel y Supabase, con un ejemplo de login con Google."
        },
        "title": {
          "en": "Understanding Software Development",
          "es": "Entender el desarrollo de software"
        },
        "status": "published",
        "sections": softwareDevelopmentSections
      },
      {
        "slug": "web-asset-optimization",
        "title": {
          "es": "Optimización de assets para web (imágenes, videos, 3D)",
          "en": "Optimizing Assets for the Web (Images, Video, 3D)"
        },
        "summary": {
          "es": "Cómo preparar imágenes, videos y modelos 3D para que carguen más rápido en la web.",
          "en": "Preparing images, videos and 3D models for faster loading on the web."
        },
        "status": "coming-soon"
      },
      {
        "slug": "design-systems",
        "title": {
          "es": "Design Systems",
          "en": "Design Systems"
        },
        "summary": {
          "es": "Crear, controlar y desarrollar sistemas de diseño UI centralizados y amigables para agentes.",
          "en": "Creating, managing and developing centralized UI design systems that agents can work with."
        },
        "status": "coming-soon"
      }
    ]
  }
];
