# Educational web project explorer

V2 only. Mounted by `LearningSection.projectExplorer` in the software-development article, under `file-types`. Existing article paragraphs and diagrams are preserved.

- Data: `src/data/projectExplorer.ts`. Each project has a stable id, root name, initial file, technologies, translated descriptions and a flat list of file paths. Parent folders are inferred. Optional empty folders are declared separately.
- Add a file with its format, Spanish and English purpose, an illustrative snippet or local media preview, and optional related paths. Files and folders keep the same names in both languages.
- Interaction and keyboard handling: `src/components/learning/ProjectExplorer.tsx`. Tabs use Left/Right/Home/End. The tree uses Up/Down/Home/End to move focus, Left/Right to collapse, expand and move to parent/child, and Enter/Space to select. Related links expand ancestors and reveal the target.
- CSS: `ProjectExplorer.css`. Uses the existing palette variables, with local light/dark syntax colors. Code stays real text. No preview is evaluated, no API call occurs, no 3D runtime or audio engine is loaded, and there are no added dependencies.
- Preview media is illustrative and reuses local portfolio assets. The displayed SVG preview matches its sample code. WOFF2 and MP3 show labeled representations. The rocket picture is explicitly not a real GLB viewer.
- Run `node scripts/check-project-explorer.cjs` to validate paths, initial selections, translations, related links, local media and snippet syntax. These checks do not run sample code.

## Technical references

Reviewed against [Next.js project conventions](https://nextjs.org/docs/app/getting-started/project-structure), the installed Next.js documentation, [Vite environment variables](https://vite.dev/guide/env-and-mode), and [Supabase data security](https://supabase.com/docs/guides/database/secure-data).

Folder names like `components`, `pages` in a Vite project, `lib`, `tests` and `docs` are organizational choices. Next.js App Router names like `app`, `page.tsx`, `layout.tsx` and `route.ts` have framework-defined meanings. Generated files and dependency internals are representative excerpts, not complete build artifacts. Values in environment examples are fictional; public browser configuration is distinguished from server-only secrets.
