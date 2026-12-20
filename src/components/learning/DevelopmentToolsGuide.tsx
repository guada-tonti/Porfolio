import type { ReactNode } from 'react';
import type { Locale } from '@/data/types';
import { connectedTools, developmentConcepts, developmentEditors, developmentTerms, overlappingTools } from '@/data/developmentTools';
import type { DevelopmentVisual } from '@/data/developmentTools';
import './DevelopmentToolsGuide.css';

function InlineText({ children }: { children: string }) {
  return <>{children.split(/(\*\*.*?\*\*)/g).map((part, index) => part.startsWith('**') && part.endsWith('**') ? <strong key={index}>{part.slice(2, -2)}</strong> : part)}</>;
}
function WindowFrame({ title, children }: { title: string; children: ReactNode }) {
  return <>
    <rect className="dt-canvas" x=".5" y=".5" width="319" height="209" rx="6" />
    <path className="dt-line" d="M1 31H319" />
    <circle className="dt-dot" cx="14" cy="16" r="2" /><circle className="dt-dot" cx="23" cy="16" r="2" /><circle className="dt-dot" cx="32" cy="16" r="2" />
    <text className="dt-window-title" x="48" y="20">{title}</text>
    {children}
  </>;
}
function CodeLines({ lines, x, y, gap = 18, plain = false }: { lines: string[]; x: number; y: number; gap?: number; plain?: boolean }) {
  return <>{lines.map((line, index) => <text key={index} x={x} y={y + index * gap} className={plain ? 'dt-code' : `dt-code ${index % 3 === 0 ? 'dt-purple' : index % 3 === 1 ? 'dt-green' : ''}`} xmlSpace="preserve">{line}</text>)}</>;
}
function EditorDrawing({ locale, labeled = false }: { locale: Locale; labeled?: boolean }) {
  const es = locale === 'es';
  return <WindowFrame title={labeled ? (es ? 'Entorno de desarrollo integrado' : 'Integrated development environment') : (es ? 'Editor de código' : 'Code editor')}>
    <rect x="1" y="32" width="94" height="177" className="dt-panel" />
    <path className="dt-line" d="M95 32V209M95 148H319" />
    <text className="dt-area-label" x="12" y="50">{es ? 'ARCHIVOS' : 'FILES'}</text>
    <text className="dt-code" x="13" y="76">⌄ src</text>
    <text className="dt-code dt-purple" x="22" y="96">App.tsx</text>
    <text className="dt-code" x="22" y="116">global.css</text>
    <text className="dt-code" x="13" y="143">package.json</text>
    <text className="dt-area-label" x="107" y="50">{labeled ? (es ? 'EDITOR DE CÓDIGO' : 'CODE EDITOR') : 'App.tsx'}</text>
    <CodeLines x={108} y={77} gap={17} lines={['export function App() {', '  return (', '    <h1>Hello world</h1>', '  );', '}']} />
    <text className="dt-area-label" x="107" y="168">TERMINAL</text>
    <text className="dt-code dt-green" x="108" y="188">$ npm run dev</text>
    <text className="dt-small" x="108" y="202">http://localhost:5173</text>
  </WindowFrame>;
}

function ToolDrawing({ kind, locale }: { kind: DevelopmentVisual; locale: Locale }) {
  const es = locale === 'es';
  const descriptions: Record<DevelopmentVisual, string> = {
    plain: es ? 'Esquema de un archivo HTML en un editor de texto plano, sin resaltado de sintaxis.' : 'Diagram of an HTML file in a plain-text editor, without syntax highlighting.',
    editor: es ? 'Esquema de un editor con archivos a la izquierda, código con colores y una terminal.' : 'Diagram of an editor with files on the left, color-highlighted code and a terminal.',
    online: es ? 'Esquema de un editor online: código a la izquierda y un círculo como resultado a la derecha.' : 'Diagram of an online editor: code on the left and a circle as output on the right.',
    agent: es ? 'Esquema de una conversación con un agente de código y los archivos que propone modificar.' : 'Diagram of a coding-agent conversation and the files it proposes to change.',
    cli: es ? 'Terminal ilustrativa: comandos git status, gh repo view y codex, con sus resultados de ejemplo.' : 'Illustrative terminal: git status, gh repo view and codex commands, with sample output.',
    ide: es ? 'Entorno de desarrollo esquemático con tres áreas identificadas: archivos, editor de código y terminal.' : 'Schematic development environment with three labeled areas: files, code editor and terminal.',
    sdk: es ? 'Un SDK agrupa librerías, herramientas y documentación que se integran en una aplicación; no representa una interfaz gráfica.' : 'An SDK groups libraries, tools and documentation integrated into an app; this is not a graphical user interface.',
  };
  return <figure className="dt-visual">
    <svg viewBox="0 0 320 210" role="img" aria-label={descriptions[kind]}>
      {kind === 'plain' && <WindowFrame title="index.html">
        <text className="dt-small" x="14" y="49">{es ? 'Texto plano' : 'Plain text'}</text>
        <CodeLines x={16} y={76} gap={20} plain lines={['<!doctype html>', '<html lang="en">', '  <body>', '    <h1>My website</h1>', '  </body>', '</html>']} />
      </WindowFrame>}
      {(kind === 'editor' || kind === 'ide') && <EditorDrawing locale={locale} labeled={kind === 'ide'} />}
      {kind === 'online' && <WindowFrame title={es ? 'Editor online · navegador' : 'Online editor · browser'}>
        <rect x="1" y="32" width="185" height="177" className="dt-panel" />
        <path className="dt-line" d="M186 32V209M1 58H319" />
        <text className="dt-area-label" x="14" y="49">sketch.js · p5.js</text>
        <text className="dt-area-label" x="202" y="49">{es ? 'RESULTADO' : 'OUTPUT'}</text>
        <CodeLines x={14} y={83} gap={19} lines={['function setup() {', '  createCanvas(120, 120);', '  background(245);', '  fill(130, 105, 170);', '  circle(60, 60, 54);', '}']} />
        <rect x="198" y="70" width="110" height="110" fill="#f5f5f5" />
        <circle cx="253" cy="125" r="25" fill="#8269aa" />
        <path className="dt-line" d="M198 70H308V180H198Z" />
      </WindowFrame>}
      {kind === 'agent' && <WindowFrame title={es ? 'Agente de código' : 'Coding agent'}>
        <rect x="1" y="32" width="78" height="177" className="dt-panel" />
        <path className="dt-line" d="M79 32V209" />
        <text className="dt-area-label" x="10" y="50">{es ? 'ARCHIVOS' : 'FILES'}</text>
        <text className="dt-small" x="10" y="76">⌄ src</text>
        <text className="dt-small" x="16" y="96">Header.tsx</text>
        <text className="dt-small" x="16" y="115">Menu.tsx</text>
        <text className="dt-area-label" x="94" y="52">{es ? 'VOS' : 'YOU'}</text>
        <text className="dt-code" x="94" y="71">{es ? 'Agregá un menú de navegación.' : 'Add a navigation menu.'}</text>
        <text className="dt-area-label dt-purple" x="94" y="99">{es ? 'AGENTE' : 'AGENT'}</text>
        <text className="dt-code" x="94" y="117">{es ? 'Reviso la cabecera y creo' : 'I’ll inspect the header and'}</text>
        <text className="dt-code" x="94" y="133">{es ? 'un componente reutilizable.' : 'create a reusable component.'}</text>
        <rect x="92" y="147" width="214" height="42" rx="3" className="dt-panel dt-outline" />
        <text className="dt-code dt-green" x="103" y="164">+ Menu.tsx</text>
        <text className="dt-code dt-purple" x="103" y="180">~ Header.tsx</text>
        <text className="dt-small" x="94" y="202">{es ? 'Cambios para revisar' : 'Changes to review'}</text>
      </WindowFrame>}
      {kind === 'cli' && <WindowFrame title="Terminal">
        <CodeLines x={16} y={59} plain gap={20} lines={['$ git status', 'On branch main', 'nothing to commit', '$ gh repo view', 'example / my-project', '$ codex', '> Describe a development task']} />
        <path className="dt-line" d="M14 124H306" />
      </WindowFrame>}
      {kind === 'sdk' && <>
        <text className="dt-sdk-title" x="160" y="25" textAnchor="middle">SDK</text>
        {[{ x: 8, title: es ? 'Librerías' : 'Libraries', mark: '{ }' }, { x: 116, title: es ? 'Herramientas' : 'Tools', mark: '>_' }, { x: 224, title: es ? 'Documentación' : 'Documentation', mark: '# Aa' }].map(item => <g key={item.x}>
          <rect x={item.x} y="47" width="88" height="73" rx="4" className="dt-panel dt-outline" />
          <text className="dt-sdk-mark dt-purple" x={item.x + 44} y="78" textAnchor="middle">{item.mark}</text>
          <text className="dt-small" x={item.x + 44} y="105" textAnchor="middle">{item.title}</text>
        </g>)}
        <path className="dt-line" d="M52 125V142H268V125M160 142V159M156 155L160 159L164 155" />
        <rect x="76" y="166" width="168" height="34" rx="4" className="dt-canvas" />
        <text className="dt-code" x="160" y="187" textAnchor="middle">{es ? 'Tu aplicación' : 'Your application'}</text>
      </>}
    </svg>
    <figcaption>{es ? 'Esquema ilustrativo · no es una captura real' : 'Illustrative diagram · not a real screenshot'}</figcaption>
  </figure>;
}

export function DevelopmentToolsGuide({ kind, locale }: { kind: 'tools' | 'terms'; locale: Locale }) {
  const es = locale === 'es';
  const items = kind === 'tools' ? developmentEditors : developmentTerms;
  return <div className="development-guide">
    <div className="dt-rows">{items.map(item => <div className="dt-row" key={item.id}>
      <ToolDrawing kind={item.id} locale={locale} />
      <div className="dt-explanation">
        <h3>{item.title[locale]}</h3>
        {item.paragraphs.map((paragraph, index) => <p key={index}><InlineText>{paragraph[locale]}</InlineText></p>)}
        {item.features && <ul className="dt-features">{item.features.map(feature => <li key={feature.en}>{feature[locale]}</li>)}</ul>}
        {item.detail && <p><InlineText>{item.detail[locale]}</InlineText></p>}
        <p className="dt-examples"><strong>{es ? 'Ejemplos:' : 'Examples:'}</strong>{' '}{item.examples[locale]}</p>
      </div>
    </div>)}</div>
    {kind === 'tools' ? <p className="dt-closing"><InlineText>{overlappingTools[locale]}</InlineText></p> : <>
      <div className="dt-summary">
        <h3 id="development-concepts-summary">{es ? 'Los conceptos, de un vistazo' : 'The concepts at a glance'}</h3>
        <table aria-labelledby="development-concepts-summary">
          <thead><tr><th scope="col">{es ? 'Concepto' : 'Concept'}</th><th scope="col">{es ? 'Qué nos permite hacer' : 'What it lets us do'}</th></tr></thead>
          <tbody>{developmentConcepts.map(concept => <tr key={concept.name.en}><th scope="row">{concept.name[locale]}</th><td>{concept.purpose[locale]}</td></tr>)}</tbody>
        </table>
      </div>
      <p className="dt-closing"><InlineText>{connectedTools[locale]}</InlineText></p>
    </>}
  </div>;
}
