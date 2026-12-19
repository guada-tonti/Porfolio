# V1 and V2 portfolio workspaces

| Version | Checkout | Branch | Preview |
| --- | --- | --- | --- |
| V1 — stable | `/Users/guada/Desktop/1 Guada/0 Proyectos/Porfolio26 v2` | `codex/portfolio-v1` | http://localhost:3000/es |
| V2 — experimental | `/Users/guada/.codex/worktrees/portfolio-v2/porfolio` | `codex/portfolio-v2` | http://localhost:3001/es |

Each checkout has its own source files, node_modules and .next build output. They share Git history only. Editing one does not change the other. Both start with the current project and Learning Journal content saved in commit `ae514e2`. The original/main branch and GitHub deployment were not modified.

## Running

Run `npm run dev` in either directory. V1 defaults to port 3000 and V2 to port 3001. The V1 header’s local edition links move between the two servers, so both servers need to be running for those links to work. V2 does not display an edition selector; open either preview URL directly to change versions. `/en` and `/es` are available in each.

V1 always opens the original light home. V2 opens the immersive home with the KAMPUS video and defaults to light mode when no preference has been saved. The header’s sun/moon switch offers a dark palette without changing the layout, grid, or pointer effect; the preference persists across navigation, reloads, and locales. This home was labelled V3 in the earlier five-option exploration. Query parameters and the old browser-local version preference no longer select a different home.

## Working

- Ask for “V1” or “V2” changes; V2 is the current exploration checkout attached to this chat.
- Project, article, resume and other content files are independent as well. Say “both versions” for changes that should appear in both.
- Save focused commits in the corresponding branch. Transfer a chosen change with a reviewed cherry-pick or file-level edit, rather than merging the entire experimental branch into V1.
- Check the branch and diff before publishing. No push or deployment was performed during setup.

## Restoring the starting point

`ae514e2` records the full state before separating the environments. Older untracked draft assets in the original folder were left untouched and excluded from the snapshot.

## Setup verification

Both homes were reviewed in the browser on desktop and at 390 × 844. Tested V1 → V2 → V1, English and Spanish, mobile version links and V2 resume navigation. The V2 mobile video uses the smaller file. TypeScript and targeted ESLint passed in each checkout.
