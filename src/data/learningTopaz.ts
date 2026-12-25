// Selected Topaz model versions and variants verified against official sources on 2026-12-25.
export const topazModelGroups = [
  {
    "title": {
      "es": "Imágenes",
      "en": "Images"
    },
    "families": [
      {
        "name": "Bloom",
        "description": {
          "es": "Ampliación creativa de imágenes generadas con IA.",
          "en": "Creative upscaling for AI-generated images."
        },
        "versions": [
          {
            "name": "Bloom 2",
            "description": {
              "es": "Amplía imágenes generadas con IA y permite ajustar cuánto detalle nuevo incorporar.",
              "en": "Upscales AI-generated images with control over how much new detail to add."
            },
            "url": "https://app.topazlabs.com/workflows"
          },
          {
            "name": "Bloom",
            "description": {
              "es": "Versión original de ampliación creativa, con prompt opcional.",
              "en": "Original creative upscaling model, with an optional prompt."
            },
            "url": "https://docs.topazlabs.com/cloud-apps/imageweb-models"
          },
          {
            "name": "Bloom Realism",
            "description": {
              "es": "Variante para recuperar texturas más naturales en imágenes generadas con IA.",
              "en": "A variant for more natural textures in AI-generated images."
            },
            "url": "https://docs.topazlabs.com/cloud-apps/imageweb-models"
          },
          {
            "name": "Bloom Precision",
            "description": {
              "es": "Variante con controles de mejora facial y corrección de color.",
              "en": "A variant with face enhancement and color correction controls."
            },
            "url": "https://docs.topazlabs.com/cloud-apps/imageweb-models"
          }
        ],
        "versioned": true
      },
      {
        "name": "Wonder",
        "description": {
          "es": "Restauración y ampliación generativa de imágenes.",
          "en": "Generative image restoration and upscaling."
        },
        "versions": [
          {
            "name": "Wonder 4",
            "description": {
              "es": "Combina ampliación, enfoque y reducción de ruido. Disponible en Topaz for Web.",
              "en": "Combines upscaling, sharpening and denoising. Available in Topaz for Web."
            },
            "url": "https://www.topazlabs.com/updates/nov2026"
          },
          {
            "name": "Wonder 3.5",
            "description": {
              "es": "Versión incluida en Topaz Photo; la disponibilidad depende de la aplicación.",
              "en": "A version included in Topaz Photo; availability depends on the app."
            },
            "url": "https://www.topazlabs.com/topaz-photo"
          },
          {
            "name": "Wonder 3",
            "description": {
              "es": "Mejora el detalle natural y el realismo respecto de Wonder 2.",
              "en": "Improves natural detail and realism over Wonder 2."
            },
            "url": "https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models"
          },
          {
            "name": "Wonder 2",
            "description": {
              "es": "Segunda generación, orientada a restaurar imágenes de baja calidad.",
              "en": "Second generation, aimed at restoring low-quality images."
            },
            "url": "https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models"
          },
          {
            "name": "Wonder 1",
            "description": {
              "es": "Versión inicial para mejorar imágenes pequeñas, suaves o comprimidas.",
              "en": "Initial version for improving small, soft or compressed images."
            },
            "url": "https://docs.topazlabs.com/topaz-gigapixel/enhancements/ai-models/generative-models"
          }
        ],
        "versioned": true
      }
    ]
  },
  {
    "title": {
      "es": "Video",
      "en": "Video"
    },
    "families": [
      {
        "name": "Starlight",
        "description": {
          "es": "Mejora y ampliación generativa de video.",
          "en": "Generative video enhancement and upscaling."
        },
        "versions": [
          {
            "name": "Starlight 2.7",
            "description": {
              "es": "Mejora la consistencia entre fotogramas y el detalle natural. Continúa la línea Precise y se ofrece en la nube.",
              "en": "Improves consistency between frames and natural detail. Continues the Precise line and is offered in the cloud."
            },
            "url": "https://docs.topazlabs.com/topaz-video/project-starlight-series/starlight-precise-25"
          },
          {
            "name": "Starlight Precise 2.6",
            "description": {
              "es": "Agrega niveles de nitidez a la línea Precise.",
              "en": "Adds sharpness levels to the Precise line."
            },
            "url": "https://docs.topazlabs.com/topaz-video/project-starlight-series/starlight-precise-25"
          },
          {
            "name": "Starlight Precise 2.5",
            "description": {
              "es": "Versión anterior de la línea, centrada en rostros y texturas realistas.",
              "en": "An earlier version focused on realistic faces and textures."
            },
            "url": "https://docs.topazlabs.com/topaz-video/project-starlight-series/starlight-precise-25"
          },
          {
            "name": "Starlight Fast 3",
            "description": {
              "es": "Variante orientada a procesar más rápido; mejora calidad y velocidad frente a Fast 2.",
              "en": "A speed-focused variant, improving quality and speed over Fast 2."
            },
            "url": "https://docs.topazlabs.com/topaz-video/project-starlight-series/starlight-fast-2-local"
          },
          {
            "name": "Starlight Fast 2",
            "description": {
              "es": "Generación anterior de la variante rápida, también disponible para procesamiento local.",
              "en": "Previous generation of the fast variant, also available for local processing."
            },
            "url": "https://docs.topazlabs.com/topaz-video/project-starlight-series/starlight-fast-2-local"
          }
        ],
        "versioned": true
      }
    ]
  }
];
