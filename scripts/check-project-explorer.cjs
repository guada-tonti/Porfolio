/* Data integrity and illustrative snippet syntax; no snippets are executed. */
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const ts = require('typescript');
const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src/data/projectExplorer.ts'), 'utf8');
const compiled = ts.transpile(source, { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
const data = {};
new Function('exports', compiled)(data);
let files = 0;
let folders = 0;
assert.equal(data.explorerProjects.length, 5);
for (const project of data.explorerProjects) {
  const paths = new Set(project.nodes.map(node => node.path));
  assert.equal(paths.size, project.nodes.length, `Duplicate path in ${project.id}`);
  assert.ok(paths.has(project.initial), `Missing initial file in ${project.id}`);
  for (const node of project.nodes) {
    assert.ok(node.purpose.es && node.purpose.en, `Missing translation: ${node.path}`);
    for (const related of node.related || []) assert.ok(paths.has(related), `Missing related file: ${project.id}/${related}`);
    if (node.preview) assert.ok(['public', 'src/app'].some(dir => fs.existsSync(path.join(root, dir, node.preview))), `Missing image: ${node.preview}`);
    if (node.kind === 'folder') { folders++; continue; }
    files++;
    assert.ok(data.fileFormats[node.kind], `Unknown format: ${node.kind}`);
    assert.ok(node.code || ['image','audio','model','font'].includes(node.kind), `Missing preview: ${node.path}`);
    if (node.kind === 'json') JSON.parse(node.code);
    if (['js','ts','tsx','jsx'].includes(node.kind) && node.code) {
      const scriptKind = node.kind === 'tsx' ? ts.ScriptKind.TSX : node.kind === 'jsx' ? ts.ScriptKind.JSX : ts.ScriptKind.TS;
      const parsed = ts.createSourceFile(node.path, node.code, ts.ScriptTarget.Latest, true, scriptKind);
      assert.equal(parsed.parseDiagnostics.length, 0, `Invalid snippet: ${project.id}/${node.path}`);
    }
    if (node.kind === 'env') assert.ok(!/VITE_.*(?:SECRET|SERVICE_ROLE|PASSWORD)|NEXT_PUBLIC_.*(?:SECRET|PASSWORD)/.test(node.code), `Private value exposed: ${node.path}`);
  }
  console.log(`${project.id}: ${project.nodes.length} nodes, initial ${project.initial}`);
}
console.log(`Passed: ${files} files and ${folders} folders; translations, related paths, local previews and snippet syntax.`);
