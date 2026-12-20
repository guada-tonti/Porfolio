import type { Locale } from './types';
import type { LearningSection } from './learning';

type Text = Record<Locale, string>;
export type DevelopmentVisual = 'plain' | 'editor' | 'online' | 'agent' | 'cli' | 'ide' | 'sdk';
interface GuideItem {
  id: DevelopmentVisual;
  title: Text;
  paragraphs: Text[];
  examples: Text;
  features?: Text[];
  detail?: Text;
}
const t = (es: string, en: string): Text => ({ es, en });

export const developmentEditors: GuideItem[] = [
  {
    id: 'plain', title: t('Editores de texto básicos', 'Basic text editors'),
    paragraphs: [t('Permiten crear y modificar **texto plano**, sin utilizar herramientas específicas de programación. Podemos escribir las etiquetas de un archivo HTML, guardarlo con la extensión .html y abrirlo en el navegador.', 'Let us create and edit **plain text** without specialized programming tools. We can write HTML tags, save the file with an .html extension and open it in a browser.')],
    examples: t('Bloc de notas de Windows y TextEdit de macOS en modo texto plano.', 'Windows Notepad and macOS TextEdit in plain-text mode.'),
  },
  {
    id: 'editor', title: t('Editores de código e IDEs', 'Code editors and IDEs'),
    paragraphs: [t('Son herramientas especializadas en desarrollar software. Según la herramienta y su configuración, pueden ayudarnos con:', 'These tools specialize in software development. Depending on the tool and its configuration, they can help with:')],
    features: [t('Explorar y organizar archivos', 'Exploring and organizing files'), t('Resaltar la sintaxis', 'Syntax highlighting'), t('Autocompletar código', 'Code completion'), t('Detectar errores', 'Detecting errors'), t('Utilizar plantillas', 'Using templates'), t('Agregar extensiones', 'Adding extensions'), t('Usar una terminal integrada', 'Using an integrated terminal'), t('Ejecutar, probar y depurar', 'Running, testing and debugging')],
    detail: t('Un **IDE** es un entorno de desarrollo integrado. Tradicionalmente se distingue de un editor de código por reunir más herramientas en una misma aplicación, pero hoy muchas opciones combinan características de ambos.', 'An **IDE** is an integrated development environment. Traditionally, it differs from a code editor by bringing more tools into one application, but many tools now combine features of both.'),
    examples: t('Visual Studio Code, Cursor, Antigravity, Xcode y Android Studio.', 'Visual Studio Code, Cursor, Antigravity, Xcode and Android Studio.'),
  },
  {
    id: 'online', title: t('Entornos de desarrollo online', 'Online development environments'),
    paragraphs: [t('Permiten escribir, modificar y ejecutar código **desde el navegador**, sin preparar primero un entorno de desarrollo local. Podemos ver el código y su resultado en el mismo espacio.', 'Let us write, edit and run code **in the browser**, without first setting up a local development environment. We can see the code and its output in the same workspace.')],
    examples: t('CodePen, p5.js Web Editor y StackBlitz.', 'CodePen, p5.js Web Editor and StackBlitz.'),
  },
  {
    id: 'agent', title: t('Agentes de código con IA', 'AI coding agents'),
    paragraphs: [t('Permiten crear, modificar y organizar archivos a partir de **instrucciones en lenguaje natural**. Dependiendo de la herramienta y los permisos concedidos, también pueden ejecutar comandos, instalar dependencias, detectar errores y realizar pruebas.', 'Can create, change and organize files from **natural-language instructions**. Depending on the tool and its permissions, they may also run commands, install dependencies, identify errors and perform tests.'), t('Pueden estar integrados en un editor de código, funcionar como una aplicación independiente o utilizarse desde una terminal.', 'They can be built into a code editor, run as a standalone application or be used through a terminal.')],
    examples: t('Codex, Claude Code, Cursor y Antigravity.', 'Codex, Claude Code, Cursor and Antigravity.'),
  },
];
export const developmentTerms: GuideItem[] = [
  {
    id: 'cli', title: t('CLI — Command Line Interface', 'CLI — Command Line Interface'),
    paragraphs: [t('**Interfaz de línea de comandos.** Permite interactuar con un programa mediante instrucciones escritas en una terminal, en lugar de botones y otros controles gráficos.', '**Command-line interface.** A way to interact with a program by typing instructions into a terminal rather than using buttons and other graphical controls.'), t('La **terminal** es el espacio donde escribimos comandos y vemos sus resultados. La **CLI** es la interfaz de comandos del programa que estamos utilizando dentro de ella.', 'The **terminal** is where we type commands and see their output. The **CLI** is the command interface of the program we are using inside it.')],
    examples: t('Git CLI, GitHub CLI y Codex CLI.', 'Git CLI, GitHub CLI and Codex CLI.'),
  },
  {
    id: 'ide', title: t('IDE — Integrated Development Environment', 'IDE — Integrated Development Environment'),
    paragraphs: [t('**Entorno de desarrollo integrado.** Reúne herramientas para escribir, organizar, ejecutar, probar y depurar código dentro de una misma aplicación.', '**Integrated development environment.** Brings together tools for writing, organizing, running, testing and debugging code in one application.'), t('Podemos tener a la vista el explorador de archivos, el editor de código y una terminal. Cada área cumple una función diferente dentro del mismo entorno.', 'The file explorer, code editor and a terminal can share the same workspace. Each area serves a different purpose within the environment.')],
    examples: t('Xcode y Android Studio.', 'Xcode and Android Studio.'),
  },
  {
    id: 'sdk', title: t('SDK — Software Development Kit', 'SDK — Software Development Kit'),
    paragraphs: [t('**Kit de desarrollo de software.** Es un conjunto de herramientas, librerías y otros recursos que facilitan desarrollar para una tecnología, plataforma o servicio.', '**Software development kit.** A collection of tools, libraries and other resources that make it easier to develop for a technology, platform or service.'), t('Puede incluir código reutilizable, utilidades, documentación y ejemplos. No es necesariamente una aplicación con interfaz gráfica: muchas veces lo incorporamos como una **dependencia** del proyecto.', 'It may include reusable code, utilities, documentation and examples. It is not necessarily an application with a graphical interface: we often add it as a project **dependency**.')],
    examples: t('Android SDK y OpenAI SDK.', 'Android SDK and OpenAI SDK.'),
  },
];

export const developmentConcepts: { name: Text; purpose: Text }[] = [
  { name: t('Editor de código', 'Code editor'), purpose: t('Escribir y editar código.', 'Write and edit code.') },
  { name: t('IDE', 'IDE'), purpose: t('Desarrollar dentro de un entorno integrado.', 'Develop within an integrated environment.') },
  { name: t('Terminal', 'Terminal'), purpose: t('Introducir comandos y visualizar sus resultados.', 'Enter commands and view their output.') },
  { name: t('CLI', 'CLI'), purpose: t('Interactuar con un programa mediante comandos.', 'Interact with a program through commands.') },
  { name: t('SDK', 'SDK'), purpose: t('Utilizar recursos para desarrollar con una tecnología específica.', 'Use resources to develop with a specific technology.') },
  { name: t('Agente de código', 'Coding agent'), purpose: t('Delegar tareas de desarrollo a una IA.', 'Delegate development tasks to AI.') },
];
export const overlappingTools = t('Estas categorías **no son excluyentes**: una misma herramienta puede ser un editor de código y contar con agentes de IA integrados.', 'These categories **overlap**: the same tool can be a code editor and include AI coding agents.');
export const connectedTools = t('Podemos utilizar un **IDE** para editar nuestro proyecto, ejecutar comandos desde su **terminal** y utilizar un **SDK** para integrar una tecnología específica en nuestra aplicación. Un **agente de código** también puede ayudarnos a realizar estas tareas.', 'We can use an **IDE** to edit our project, run commands in its **terminal** and use an **SDK** to integrate a particular technology into our app. A **coding agent** can also help us with these tasks.');

export const developmentToolSections: LearningSection[] = [
  {
    id: 'creating-and-editing-files',
    title: t('¿Cómo creamos y editamos estos archivos?', 'How do we create and edit these files?'),
    paragraphs: {
      es: ['Muchos de los archivos que encontramos en un proyecto de software son simplemente **archivos de texto** que contienen instrucciones escritas siguiendo determinadas reglas. Podríamos crear y editar un archivo HTML, CSS o JavaScript utilizando cualquier **editor de texto plano**.', 'Sin embargo, existen herramientas especializadas que hacen que este trabajo sea mucho más cómodo y eficiente. Algunas resaltan el código con colores para facilitar su lectura, ofrecen autocompletado, detectan errores, permiten utilizar plantillas o nos ayudan a organizar, ejecutar y probar el proyecto.'],
      en: ['Many files in a software project are simply **text files** containing instructions written according to particular rules. We could create and edit an HTML, CSS or JavaScript file using any **plain-text editor**.', 'Specialized tools, however, make this work much easier and more efficient. Some highlight code in different colors to make it easier to read, offer completion, detect errors, provide templates or help us organize, run and test a project.'],
    },
    emphasizedParagraphs: { es: [0, 1], en: [0, 1] },
    developmentGuide: 'tools',
    references: [
      { title: t('Visual Studio Code: herramientas del editor', 'Visual Studio Code: editor features'), url: 'https://code.visualstudio.com/docs/getstarted/what-is-vscode' },
      { title: t('Google Antigravity: interfaces y agentes', 'Google Antigravity: interfaces and agents'), url: 'https://antigravity.google/docs/overview/' },
      { title: t('p5.js Web Editor', 'p5.js Web Editor'), url: 'https://editor.p5js.org/' },
    ],
  },
  {
    id: 'cli-ide-sdk',
    title: t('¿Qué significan CLI, IDE y SDK?', 'What do CLI, IDE and SDK mean?'),
    paragraphs: {
      es: ['Al buscar herramientas para desarrollar software, es habitual encontrarnos con términos y siglas que pueden resultar confusos.', '**CLI, IDE y SDK no son tres alternativas para hacer lo mismo.** Describen conceptos con funciones diferentes y pueden coexistir dentro de un mismo proyecto.'],
      en: ['When looking for software development tools, we often encounter terms and abbreviations that can be confusing.', '**CLI, IDE and SDK are not three alternatives for doing the same thing.** They describe concepts with different roles and can coexist in the same project.'],
    },
    emphasizedParagraphs: { es: [0, 1], en: [0, 1] },
    developmentGuide: 'terms',
    references: [
      { title: t('Visual Studio Code: terminal integrada', 'Visual Studio Code: integrated terminal'), url: 'https://code.visualstudio.com/docs/terminal/basics' },
      { title: t('Android Studio: entorno de desarrollo', 'Android Studio: development environment'), url: 'https://developer.android.com/studio/intro' },
      { title: t('OpenAI: SDKs y CLI', 'OpenAI: SDKs and CLI'), url: 'https://developers.openai.com/api/docs/libraries' },
    ],
  },
];
