import type { CatalogProject } from './catalog';

export const productDropProject: CatalogProject = {
  "id": "product-drop",
  "slug": "product-drop",
  "title": "KAMPUS - Product Drop",
  "year": "2026",
  "description": {
    "es": "Dirección de arte, diseño de interacción y desarrollo asistido por IA para un lanzamiento de marca inmersivo.",
    "en": "Art direction, interaction design and AI-assisted development for an immersive brand launch."
  },
  "overview": {
    "es": "KAMPUS FOOTWEAR es una marca ficticia que creé para explorar cómo presentar una colección de productos a través de una experiencia web audiovisual y lúdica. Seis zapatillas inspiradas en las décadas de 1950 a 2000 organizan un recorrido espacial con campañas, música y minijuegos propios.\n\nProyecto experimental desarrollado como trabajo final de IA para Producción Multimedia en Image Campus. Me ocupé del concepto, la identidad, la dirección de arte, el diseño de interacción y la integración del prototipo con herramientas de IA.",
    "en": "I created KAMPUS FOOTWEAR, a fictional brand, to explore how a product collection could become an audiovisual, playful web experience. Six sneakers inspired by the decades from the 1950s to the 2000s shape a spatial journey, each with its own campaign imagery, music and minigame.\n\nAn experimental project developed for the final assignment of the AI for Multimedia Production course at Image Campus. I owned the concept, identity, art direction, interaction design and integration of the prototype using AI tools."
  },
  "caseStudy": {
    "role": {
      "es": "Concepto y dirección de arte · Diseño visual e interacción · Producción de assets con IA · Desarrollo asistido por IA.",
      "en": "Concept and art direction · Visual and interaction design · AI asset production · AI-assisted development."
    },
    "summary": {
      "es": "Una alternativa a la grilla de ecommerce: transformar el lanzamiento de una colección en un recorrido que conecte producto, narrativa de marca y participación. El túnel representa el paso del tiempo; cada década define una identidad visual, una banda sonora y una mecánica de juego.",
      "en": "An alternative to the ecommerce grid: a launch experience connecting products, brand storytelling and participation. The tunnel represents the passage of time, with each decade defining a visual identity, a soundtrack and a game mechanic."
    },
    "challenge": {
      "es": "Mantener una dirección visual coherente al combinar seis universos gráficos, imágenes generadas, personajes, interfaz, animación y sonido. Además de producir assets, el desafío era comunicar decisiones de diseño a los agentes y evaluar lo que realmente ocurría en el navegador: jerarquías, controles, transiciones, fluidez y continuidad del recorrido.",
      "en": "Keep a clear visual direction across six distinct worlds, combining generated imagery, characters, UI, animation and sound. Beyond producing assets, the challenge was communicating design decisions to coding agents and judging the actual browser experience: hierarchy, controls, transitions, responsiveness and continuity."
    },
    "process": {
      "es": "Definí la marca y la colección y construí una guía visual en Figma con composiciones, tipografías y paletas para cada década. Conecté Figma a Codex mediante MCP para que el agente pudiera consultar el diseño como guía de implementación. La referencia visual permitió orientar el refinamiento del MVP con criterios concretos, en lugar de depender solo de prompts descriptivos.\n\nEl primer MVP se construyó con Antigravity. Después trabajé con Codex en iteraciones acotadas de gráfica, estados, navegación, galerías y accesos a los juegos, probando los resultados en el navegador y versionando los cambios en GitHub.\n\nGeneré y seleccioné imágenes de producto y campaña con Google Flow y GPT Image. Los personajes, sprites y escenarios comparten el lenguaje de cada época y destacan el calzado. Integré seis juegos 2D y una radio por décadas con música y efectos generados con ElevenLabs.",
      "en": "I defined the brand and collection, then built a visual guide in Figma covering composition, typography and palettes for each decade. I connected Figma to Codex through MCP so the agent could consult the design as an implementation reference. That gave the refinement process a concrete visual target rather than relying on descriptive prompts alone.\n\nI built the first MVP with Antigravity, then used Codex for focused iterations on the visual language, states, navigation, galleries and game entry points. I reviewed the results in the browser and tracked changes in GitHub.\n\nI generated and selected product and campaign imagery with Google Flow and GPT Image. Characters, sprite sheets and environments follow each decade’s visual language and feature its footwear. I integrated six 2D games and a decade-based radio with music and effects generated using ElevenLabs."
    },
    "results": {
      "es": "El resultado es un prototipo web navegable publicado en GitHub Pages: seis capítulos, seis minijuegos, campañas y una experiencia sonora integrada. Las mejores puntuaciones y recompensas de demostración se guardan localmente.\n\nEl principal aprendizaje fue sostener el criterio de diseño a lo largo de todo el flujo: definir referencias, dar instrucciones, revisar resultados y resolver los compromisos entre fidelidad visual y funcionamiento. Es una demo, sin checkout ni cupones canjeables. Quedan pendientes pruebas amplias con usuarios, accesibilidad y validación de una posible adaptación a un tótem táctil.",
      "en": "The result is a navigable web prototype published on GitHub Pages, with six chapters, six minigames, campaign imagery and integrated sound. Best scores and demonstration rewards are saved locally.\n\nThe key learning was carrying design judgment through the entire workflow: defining references, directing agents, reviewing output and balancing visual fidelity with a working experience. This is a demo, with no checkout or redeemable coupons. Broader user testing, accessibility work and validation of a potential touchscreen installation remain future steps."
    }
  },
  "disciplines": [
    "product-design",
    "creative-coding",
    "ai-creative"
  ],
  "types": [
    "interactive-experience",
    "game"
  ],
  "origin": "experimental",
  "legacyMetadata": {
    "categories": [],
    "type": "Experimental",
    "tags": [
      "Art direction",
      "Figma MCP",
      "Codex",
      "Multimedia",
      "KAMPUS"
    ]
  },
  "thumbnailBg": "bg-[#a93c3c]",
  "images": [
    {
      "src": "/images/projects/product-drop/hero.webp",
      "width": 2048,
      "height": 1114,
      "alt": {
        "es": "KAMPUS: producto y campaña Cruiser 50 integrados en el túnel interactivo.",
        "en": "KAMPUS: Cruiser 50 product and campaign integrated into the interactive tunnel."
      }
    }
  ],
  "tools": [
    {
      "id": "figma",
      "name": "Figma"
    },
    {
      "id": "codex",
      "name": "Codex"
    },
    {
      "id": "antigravity",
      "name": "Antigravity"
    },
    {
      "id": "google-flow",
      "name": "Google Flow"
    },
    {
      "id": "gpt-image",
      "name": "GPT Image"
    },
    {
      "id": "elevenlabs",
      "name": "ElevenLabs",
      "display": "text"
    },
    {
      "id": "react",
      "name": "React"
    },
    {
      "id": "threejs",
      "name": "Three.js",
      "display": "text"
    },
    {
      "id": "phaser",
      "name": "Phaser",
      "display": "text"
    },
    {
      "id": "github",
      "name": "GitHub"
    }
  ]
};
