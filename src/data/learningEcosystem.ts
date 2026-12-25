export const ecosystemModels = [
  {
    "id": "gpt",
    "name": "GPT",
    "url": "https://openai.com/research/",
    "description": {
      "en": "Text and, in some versions, audio. The capabilities depend on the specific model.",
      "es": "Texto y, en algunas versiones, audio. Las capacidades dependen del modelo concreto."
    }
  },
  {
    "id": "flux",
    "name": "FLUX",
    "url": "https://replicate.com/black-forest-labs/flux-schnell",
    "description": {
      "en": "Images. This map uses FLUX.1 schnell as the shared example.",
      "es": "Imágenes. Este mapa usa FLUX.1 schnell como ejemplo compartido."
    }
  },
  {
    "id": "kling",
    "name": "Kling",
    "url": "https://klingai.com/",
    "description": {
      "en": "Video models. Kling is also the name of the platform that offers them.",
      "es": "Modelos de video. Kling también es el nombre de la plataforma que los ofrece."
    }
  },
  {
    "id": "seedance",
    "name": "Seedance",
    "url": "https://seed.bytedance.com/en/seedance",
    "description": {
      "en": "Video from text or images.",
      "es": "Video a partir de texto o imágenes."
    }
  },
  {
    "id": "veo",
    "name": "Veo",
    "url": "https://deepmind.google/models/veo/",
    "description": {
      "en": "Video, with audio generation in supported versions.",
      "es": "Video, con generación de audio en las versiones compatibles."
    }
  },
  {
    "id": "wan",
    "name": "Wan",
    "url": "https://github.com/Wan-Video/Wan2.2",
    "description": {
      "en": "Video. Available tasks depend on the version.",
      "es": "Video. Las tareas disponibles dependen de la versión."
    }
  },
  {
    "id": "krea",
    "name": "Krea",
    "url": "https://www.krea.ai/krea-1",
    "description": {
      "es": "Modelos de imágenes desarrollados por Krea, como Krea 1. Krea también es una plataforma que reúne modelos propios y de otros desarrolladores.",
      "en": "Image models developed by Krea, including Krea 1. Krea is also a platform offering its own models alongside those from other developers."
    }
  },
  {
    "id": "nano-banana",
    "name": "Nano Banana",
    "url": "https://deepmind.google/models/gemini-image/",
    "description": {
      "es": "Generación y edición de imágenes con los modelos Gemini Image de Google, conocidos como Nano Banana.",
      "en": "Image generation and editing with Google’s Gemini Image models, known as Nano Banana."
    }
  },
  {
    "id": "ltx",
    "name": "LTX",
    "url": "https://github.com/Lightricks/LTX-Video",
    "description": {
      "es": "Familia de modelos de video de Lightricks. Las entradas y capacidades disponibles dependen de la versión.",
      "en": "A family of video models from Lightricks. Supported inputs and capabilities vary by version."
    }
  },
  {
    "id": "minimax",
    "name": "MiniMax / Hailuo",
    "url": "https://www.minimax.io/news/minimax-hailuo-23",
    "description": {
      "es": "MiniMax desarrolla los modelos de video Hailuo, que generan video a partir de texto o imágenes. También desarrolla modelos para otras tareas.",
      "en": "MiniMax develops the Hailuo video models, which generate video from text or images, as well as models for other tasks."
    }
  }
];
export const ecosystemPlatforms = [
  {
    "id": "higgsfield",
    "name": "Higgsfield",
    "url": "https://higgsfield.ai/",
    "models": [
      "veo"
    ],
    "description": {
      "en": "A creative platform for generating images and videos, with its own models and models from other developers.",
      "es": "Una plataforma creativa para generar imágenes y videos, con modelos propios y de otros desarrolladores."
    }
  },
  {
    "id": "fal",
    "name": "fal.ai",
    "url": "https://fal.ai/models/fal-ai/flux/schnell",
    "models": [
      "flux"
    ],
    "description": {
      "en": "A service with a model catalog and an interface for trying them.",
      "es": "Un servicio con catálogo de modelos y una interfaz para probarlos."
    }
  },
  {
    "id": "flow",
    "name": "Google Flow",
    "url": "https://support.google.com/flow/answer/16352836",
    "models": [
      "veo"
    ],
    "description": {
      "en": "Google’s creative platform, including access to Veo.",
      "es": "La plataforma creativa de Google, con acceso a Veo."
    }
  },
  {
    "id": "topaz",
    "name": "Topaz",
    "url": "https://www.topazlabs.com/",
    "models": [],
    "description": {
      "es": "Aplicaciones web y de escritorio para ampliar, restaurar y mejorar imágenes y video con modelos propios, como Bloom, Wonder y Starlight.",
      "en": "Web and desktop apps for upscaling, restoring and enhancing images and video with its own models, including Bloom, Wonder and Starlight."
    }
  },
  {
    "id": "chatgpt",
    "name": "ChatGPT",
    "url": "https://chatgpt.com/",
    "models": [],
    "description": {
      "en": "A conversational app with text, image and voice tools. Each feature can use a different model.",
      "es": "Una aplicación conversacional con herramientas de texto, imagen y voz. Cada función puede usar un modelo distinto."
    }
  },
  {
    "id": "krea",
    "name": "Krea",
    "url": "https://www.krea.ai/models",
    "models": [
      "veo"
    ],
    "description": {
      "en": "A creative workspace with models from different developers.",
      "es": "Un espacio creativo con modelos de distintos desarrolladores."
    }
  },
  {
    "id": "kling",
    "name": "Kling",
    "url": "https://klingai.com/",
    "models": [],
    "description": {
      "en": "A platform for using Kling’s generation tools.",
      "es": "Una plataforma para usar las herramientas generativas de Kling."
    }
  },
  {
    "id": "comfy",
    "name": "ComfyUI",
    "url": "https://comfy.org/hub/models/local/",
    "models": [
      "flux"
    ],
    "description": {
      "en": "A node-based application for composing generation workflows.",
      "es": "Una aplicación basada en nodos para armar flujos de generación."
    }
  },
  {
    "id": "replicate",
    "name": "Replicate",
    "url": "https://replicate.com/black-forest-labs/flux-schnell",
    "models": [
      "flux"
    ],
    "description": {
      "en": "A service where you can run models from different creators.",
      "es": "Un servicio para ejecutar modelos de distintos creadores."
    }
  },
  {
    "id": "flora",
    "name": "FLORA",
    "url": "https://florafauna.io/",
    "models": [],
    "description": {
      "es": "Una plataforma creativa con un lienzo de nodos para conectar modelos de imagen y video en un mismo flujo de trabajo.",
      "en": "A creative platform with a node-based canvas for connecting image and video models in a single workflow."
    }
  }
];
export const controlLevels = [
  {
    "en": "Prompt →",
    "es": "Prompt →",
    "description": {
      "en": "Describe what you want and let the app handle the process.",
      "es": "Describís lo que querés y la aplicación se ocupa del proceso."
    },
    "examples": "ChatGPT"
  },
  {
    "en": "Prompt + settings →",
    "es": "Prompt + ajustes →",
    "description": {
      "en": "Choose models, formats, references and other settings.",
      "es": "Elegís modelos, formatos, referencias y otros ajustes."
    },
    "examples": "Krea · Kling · Google Flow"
  },
  {
    "en": "Configurable workflows",
    "es": "Flujos configurables",
    "description": {
      "en": "Connect steps and models, and adjust how they work together.",
      "es": "Conectás pasos y modelos y ajustás cómo trabajan juntos."
    },
    "examples": "ComfyUI"
  }
];
