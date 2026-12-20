'use client';

import Image from 'next/image';
import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { Box, Braces, ChevronDown, ChevronRight, FileCode2, FileImage, FileJson, FileText, Folder, FolderOpen, Music2, Type, Settings2, Database, ArrowDown } from 'lucide-react';
import { explorerProjects, fileFormats, explorerIntroduction } from '@/data/projectExplorer';
import type { ExplorerNode, ExplorerProject } from '@/data/projectExplorer';
import type { Locale } from '@/data/types';
import './ProjectExplorer.css';

function FileIcon({ node, open = false }: { node: ExplorerNode; open?: boolean }) {
  const Icon = node.kind === 'folder' ? (open ? FolderOpen : Folder)
    : node.kind === 'image' || node.kind === 'svg' ? FileImage
    : node.kind === 'audio' ? Music2 : node.kind === 'model' ? Box
    : node.kind === 'font' ? Type : node.kind === 'json' ? FileJson
    : node.kind === 'sql' ? Database : node.kind === 'env' || node.kind === 'toml' || node.kind === 'ignore' ? Settings2
    : node.kind === 'md' ? FileText : node.kind === 'glsl' || node.kind === 'css' ? Braces : FileCode2;
  return <Icon size={16} strokeWidth={1.6} aria-hidden="true" data-file-kind={node.kind} />;
}

/** Small, text-only lexer for illustrative snippets, without executing code or injecting HTML. */
function CodeSample({ code, locale }: { code: string; locale: Locale }) {
  const tokenPattern = /("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`[^`]*`|\/\/.*|--.*|<!--[\s\S]*?-->|\b(?:import|from|export|default|const|let|function|return|if|new|async|await|type|void|true|false|null|create|table|alter|enable|row|level|security|policy|for|all|to|using|with|check|select|insert|into|values|not|primary|key|references|precision|varying|float|vec2|vec3|vec4)\b|\b\d+(?:\.\d+)?\b|<\/?[\w.-]+|[{}[\]();=:])/gi;
  return <div className="pe-code-frame">
    <pre tabIndex={0} aria-label={locale === 'es' ? 'Fragmento de código de ejemplo' : 'Example code snippet'}><code>
      {code.trimEnd().split('\n').map((line, lineIndex) => {
        const pieces = line.split(tokenPattern);
        return <span className="pe-code-line" key={lineIndex}>
          {line.trimStart().startsWith('#') ? <span className="pe-token-comment">{line}</span> : pieces.map((piece, index) => {
            const token = /^(\/\/|--|<!--)/.test(piece) ? 'comment' : /^["'`]/.test(piece) ? 'string'
              : /^\d/.test(piece) ? 'number' : /^[{}[\]();=:]$/.test(piece) ? 'punctuation'
              : index % 2 === 1 ? 'keyword' : undefined;
            return token ? <span key={index} className={`pe-token-${token}`}>{piece}</span> : piece;
          })}
          {'\n'}
        </span>;
      })}
    </code></pre>
    <p>{locale === 'es' ? 'Fragmento ilustrativo · no se ejecuta' : 'Illustrative excerpt · not executed'}</p>
  </div>;
}

function FilePreview({ node, locale }: { node: ExplorerNode; locale: Locale }) {
  const es = locale === 'es';
  return <>
    {node.preview && <figure className={`pe-media pe-media-${node.kind}`}>
      <Image src={node.preview} alt={es ? `Vista ilustrativa de ${node.path.split('/').at(-1)}` : `Illustrative preview of ${node.path.split('/').at(-1)}`}
        width={560} height={320} sizes="(max-width: 680px) calc(100vw - 100px), 430px" className="pe-preview-image" />
      {node.kind === 'model' && <figcaption>{es ? 'Representación de un recurso 3D · no es un visor GLB' : '3D asset illustration · not a GLB viewer'}</figcaption>}
    </figure>}
    {node.kind === 'audio' && <div className="pe-audio" role="img" aria-label={es ? 'Representación ilustrativa de un sonido MP3, sin reproducción' : 'Illustrative MP3 waveform, without playback'}>
      <Music2 size={24} strokeWidth={1.4} aria-hidden="true" />
      <div className="pe-wave" aria-hidden="true">{[10,18,14,26,34,21,40,30,18,26,36,44,30,22,34,16,26,38,28,16,22,32,18,10].map((height, index) => <i key={index} style={{ height }} />)}</div>
      <span>MP3</span>
    </div>}
    {node.kind === 'font' && <div className="pe-font-preview" aria-label={es ? 'Muestra tipográfica ilustrativa' : 'Illustrative font specimen'}><span>Aa Bb Cc</span><small>WOFF2 · {es ? 'Archivo de fuente' : 'Font file'}</small></div>}
    {node.code && <CodeSample code={node.code} locale={locale} />}
  </>;
}

function parentsOf(path: string) {
  const parts = path.split('/');
  return ['', ...parts.slice(0, -1).map((_, index) => parts.slice(0, index + 1).join('/'))];
}
function parentOf(path: string) { return path.includes('/') ? path.slice(0, path.lastIndexOf('/')) : ''; }

function ExplorerWorkspace({ project, locale, panelId }: { project: ExplorerProject; locale: Locale; panelId: string }) {
  const es = locale === 'es';
  const [selectedPath, setSelectedPath] = useState(project.initial);
  const [focusedPath, setFocusedPath] = useState(project.initial);
  const [expanded, setExpanded] = useState(() => new Set(parentsOf(project.initial)));
  const rowRefs = useRef(new Map<string, HTMLDivElement>());
  const pendingFocus = useRef(false);
  const info = useRef<HTMLDivElement>(null);
  const root: ExplorerNode = { path: '', kind: 'folder', purpose: project.description };
  const selected = project.nodes.find(node => node.path === selectedPath) ?? root;
  const name = (node: ExplorerNode) => node.path.split('/').at(-1) || project.root;
  const childrenOf = (path: string) => project.nodes.filter(node => parentOf(node.path) === path).sort((a, b) =>
    Number(b.kind === 'folder') - Number(a.kind === 'folder') || a.path.localeCompare(b.path));
  const visible: ExplorerNode[] = [];
  const collect = (node: ExplorerNode) => {
    visible.push(node);
    if (node.kind === 'folder' && expanded.has(node.path)) childrenOf(node.path).forEach(collect);
  };
  collect(root);

  useLayoutEffect(() => {
    // Wait for the workspace CSS/layout to settle without moving the article itself.
    const frame = requestAnimationFrame(() => {
      const row = rowRefs.current.get(project.initial);
      const tree = row?.closest<HTMLElement>('.pe-tree');
      if (row && tree) tree.scrollTop += row.getBoundingClientRect().top - tree.getBoundingClientRect().top - tree.clientHeight / 2;
    });
    return () => cancelAnimationFrame(frame);
  }, [project.initial]);

  useLayoutEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    const row = rowRefs.current.get(focusedPath);
    row?.focus({ preventScroll: true });
    row?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [focusedPath, expanded]);

  const toggle = (path: string) => setExpanded(current => {
    const next = new Set(current);
    if (next.has(path)) next.delete(path); else next.add(path);
    return next;
  });
  const focusNode = (path: string) => { pendingFocus.current = true; setFocusedPath(path); };
  const select = (path: string, focusTree = false) => {
    setExpanded(current => new Set([...current, ...parentsOf(path)]));
    setSelectedPath(path);
    if (focusTree) focusNode(path);
  };
  const onTreeKey = (event: KeyboardEvent<HTMLDivElement>, node: ExplorerNode) => {
    const index = visible.findIndex(item => item.path === node.path);
    if (!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight','Home','End','Enter',' '].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if (event.key === 'ArrowDown') focusNode(visible[Math.min(index + 1, visible.length - 1)].path);
    if (event.key === 'ArrowUp') focusNode(visible[Math.max(0, index - 1)].path);
    if (event.key === 'Home') focusNode('');
    if (event.key === 'End') focusNode(visible.at(-1)!.path);
    if (event.key === 'Enter' || event.key === ' ') select(node.path);
    if (event.key === 'ArrowRight' && node.kind === 'folder') {
      if (!expanded.has(node.path)) toggle(node.path);
      else if (childrenOf(node.path)[0]) focusNode(childrenOf(node.path)[0].path);
    }
    if (event.key === 'ArrowLeft') {
      if (node.kind === 'folder' && expanded.has(node.path)) toggle(node.path);
      else if (node.path) focusNode(parentOf(node.path));
    }
  };
  const renderNode = (node: ExplorerNode, level = 1) => <div key={node.path} role="none">
    <div role="treeitem" aria-label={name(node)} aria-owns={node.kind === 'folder' && expanded.has(node.path) ? `${panelId}-group-${node.path || 'root'}` : undefined} aria-level={level} aria-selected={selectedPath === node.path}
      aria-expanded={node.kind === 'folder' ? expanded.has(node.path) : undefined}
      tabIndex={focusedPath === node.path ? 0 : -1} className="pe-tree-row"
      style={{ paddingLeft: 8 + (level - 1) * 14 }}
      ref={element => { if (element) rowRefs.current.set(node.path, element); else rowRefs.current.delete(node.path); }}
      onFocus={() => setFocusedPath(node.path)} onKeyDown={event => onTreeKey(event, node)}
      onClick={event => { event.currentTarget.focus({ preventScroll: true }); select(node.path); }}>
      {node.kind === 'folder' ? <button type="button" tabIndex={-1} className="pe-folder-toggle"
        aria-label={`${expanded.has(node.path) ? (es ? 'Cerrar' : 'Collapse') : (es ? 'Abrir' : 'Expand')} ${name(node)}`}
        onClick={event => { event.stopPropagation(); focusNode(node.path); toggle(node.path); }}>
        {expanded.has(node.path) ? <ChevronDown size={13} aria-hidden="true" /> : <ChevronRight size={13} aria-hidden="true" />}
      </button> : <span className="pe-file-spacer" />}
      <FileIcon node={node} open={expanded.has(node.path)} /><span className="pe-filename">{name(node)}</span>
      {node.generated && <span className="pe-generated-dot" title={es ? 'Generado automáticamente' : 'Automatically generated'} aria-hidden="true" />}
    </div>
    {node.kind === 'folder' && expanded.has(node.path) && <div role="group" id={`${panelId}-group-${node.path || 'root'}`} className="pe-tree-group" style={{ '--pe-guide-left': `${16 + (level - 1) * 14}px` } as CSSProperties}>{childrenOf(node.path).map(child => renderNode(child, level + 1))}</div>}
  </div>;

  return <div className="pe-workspace" role="tabpanel" id={panelId} aria-labelledby={`${panelId}-tab`}>
    <div className="pe-project-description"><p>{project.description[locale]}</p><p className="pe-technologies">{project.technologies.join(' · ')}</p></div>
    <div className="pe-panels">
      <div className="pe-browser">
        <div className="pe-panel-bar"><span>{es ? 'Explorador' : 'Explorer'}</span><span>{es ? 'Archivos del proyecto' : 'Project files'}</span></div>
        <div className="pe-tree" role="tree" aria-label={es ? `Archivos y carpetas de ${project.root}` : `Files and folders in ${project.root}`}>
          {renderNode(root)}
        </div>
        <div className="pe-tree-help"><span>{es ? 'Seleccioná un nombre para aprender. Usá los chevrones para abrir carpetas.' : 'Select a name to learn more. Use chevrons to expand folders.'}</span>
          <button type="button" onClick={() => { info.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); info.current?.focus({ preventScroll: true }); }}>{es ? 'Ver explicación' : 'Read explanation'}<ArrowDown size={13} aria-hidden="true" /></button>
        </div>
      </div>
      <div className="pe-info" ref={info} tabIndex={-1} role="region" aria-labelledby={`${panelId}-filename`}>
        <div className="pe-info-heading"><FileIcon node={selected} open /><div><p className="pe-path">{project.root}/{selected.path}</p><h3 id={`${panelId}-filename`}>{name(selected)}{selected.kind === 'folder' ? '/' : ''}</h3></div></div>
        <p className="pe-kind">{selected.kind === 'folder' ? (es ? 'Carpeta' : 'Folder') : fileFormats[selected.kind].label}{selected.generated && <span>{es ? 'Generado' : 'Generated'}</span>}</p>
        <p className="pe-purpose">{selected.purpose[locale]}</p>
        {selected.kind === 'folder' ? <div className="pe-folder-content">
          <h4>{es ? 'Qué encontramos aquí' : 'What you can find here'}</h4>
          <p>{selected.generated ? (es ? 'La herramienta genera esta carpeta. No solemos editarla a mano.' : 'Tooling generates this folder. We normally do not edit it by hand.') : (es ? 'El equipo organiza estos archivos. Algunas carpetas iniciales pueden crearse con una plantilla.' : 'The team organizes these files. A starter template may create some initial folders.')}</p>
          {childrenOf(selected.path).length ? <ul>{childrenOf(selected.path).map(child => <li key={child.path}><button type="button" onClick={() => select(child.path, true)}><FileIcon node={child} /><span>{name(child)}{child.kind === 'folder' ? '/' : ''}</span></button></li>)}</ul>
            : <p>{es ? 'En este ejemplo no mostramos archivos dentro de esta carpeta.' : 'No files inside this folder are shown in this example.'}</p>}
        </div> : <>
          <h4>{es ? '¿Cómo se ve?' : 'What does it look like?'}</h4>
          <FilePreview node={selected} locale={locale} />
          <h4>{es ? 'Sobre este tipo de archivo' : 'About this file type'}</h4>
          <p className="pe-format-description">{fileFormats[selected.kind].about[locale]}</p>
        </>}
        {!!selected.related?.length && <div className="pe-related"><h4>{es ? 'Archivos relacionados' : 'Related files'}</h4><ul>{selected.related.map(path => <li key={path}><button type="button" onClick={() => select(path, true)}>{path}<ChevronRight size={12} aria-hidden="true" /></button></li>)}</ul></div>}
      </div>
    </div>
    <p className="pe-selection-status" role="status" aria-live="polite">{es ? 'Seleccionado:' : 'Selected:'} {project.root}/{selected.path}</p>
  </div>;
}

export function ProjectExplorer({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const es = locale === 'es';
  const tabKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const next = event.key === 'ArrowRight' ? (index + 1) % explorerProjects.length
      : event.key === 'ArrowLeft' ? (index - 1 + explorerProjects.length) % explorerProjects.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? explorerProjects.length - 1 : undefined;
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };
  return <><p className="pe-introduction">{explorerIntroduction[locale]}</p><div className="project-explorer">
    <div className="pe-tabs" role="tablist" aria-label={es ? 'Tipos de proyectos web' : 'Web project types'}>
      {explorerProjects.map((project, index) => <button type="button" role="tab" key={project.id}
        id={`${id}-${project.id}-tab`} aria-controls={active === index ? `${id}-${project.id}` : undefined} aria-selected={active === index} tabIndex={active === index ? 0 : -1}
        ref={element => { tabs.current[index] = element; }} onClick={() => setActive(index)} onKeyDown={event => tabKey(event, index)}>
        <span className="pe-tab-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>{project.title[locale]}
      </button>)}
    </div>
    <ExplorerWorkspace key={explorerProjects[active].id} project={explorerProjects[active]} locale={locale} panelId={`${id}-${explorerProjects[active].id}`} />
    <p className="pe-caption">{es ? 'Cinco ejemplos, no una estructura obligatoria. La organización cambia según las tecnologías y las necesidades del proyecto. Los nombres de archivo son los mismos en ambos idiomas.' : 'Five examples, not a required structure. Organization varies with technologies and project needs. File names stay the same in both languages.'}</p>
  </div></>;
}
