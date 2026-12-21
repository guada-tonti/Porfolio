# Home exploration — 15 December 2026

## Current state

This exploration now lives in its own V2 worktree on port 3001, with the immersive home fixed as the default in development and builds. It was labelled V3 in the earlier five-option exploration. The original home lives separately in V1 on port 3000. Local header links now navigate between the independent servers. See [portfolio-versions.md](portfolio-versions.md). The sections below record earlier exploration stages and their historical checks.

## Initial exploration archive

Development-only experiment. Production and V0 retain the original Hero and every existing home section. Inner pages remain unchanged, apart from the development-only version switcher.

No reference images accompanied the brief. Direction is grounded in the existing white editorial site, handwritten logo, sans/serif contrast and actual project assets.

| Version | Creative concept and art direction | Composition and hierarchy | Characteristic interaction and navigation |
| --- | --- | --- | --- |
| V1 Spatial Gallery | A small digital exhibition; pale paper and sculptural planes | Professional introduction left; curved project installation right; current project caption below | Spring-based pointer perspective; numbered project selectors and direct case links; static touch/reduced-motion view |
| V2 Living Moodboard | A designer's working table, warm paper and cobalt annotations | Oversized serif introduction above; intentionally overlapping real project fragments; project context alongside | Select/focus a fragment to bring it forward and expose context; optional tidy/spread action; normal links |
| V3 Immersive Project Showcase | A screening room for the work, dark ink and precise white typography | Personal role and statement above; large framed project image; project title and index below | Crossfade images using accessible project tabs; explicit case link; touch and keyboard selection, no autoplay |
| V4 Editorial Motion | An oversized printed index, ivory paper and vermilion | Giant type establishes voice; compact professional profile; numbered project lines intersect a photographic margin | Hover/focus project lines updates a masked image; direct links and mobile inline preview; typographic hover shifts |
| V5 Creative Playground | A visual mixing desk connecting three strands of a real practice | Clear intro; three labelled controls; composed project stage with live context | Adjust product/visual/play emphasis to discover a relevant real project; accessible range controls and preset shortcuts; direct case link |

## Technical approach

Existing Next/React and Motion. CSS perspective instead of WebGL. Each variant is loaded by its own dynamic import. Images use next/image and responsive sizes. The later KAMPUS video experiment is documented below. Pointer motion runs through Motion values and springs, not React renders. Reduced motion cancels spatial/entry movement. State is URL-addressable and localStorage-backed; storage failure does not block navigation. No production feature flags or changes to case studies.

## Review log

To be completed with rendered desktop/mobile and interaction observations.

### Rendered review results

Reviewed individually at 1440 × 900 and 390 × 844, across Spanish and English. Two desktop review cycles plus mobile refinement; inspected the live interactions, not only static frames.

| Version | First review finding | Refinement and second review |
| --- | --- | --- |
| V1 | Duplicate project label beneath the plane; mobile line breaks joined words | Simplified image caption, increased microcopy contrast, separated mobile serif phrase; selected Product Drop with the numbered control and checked the reordered planes and direct link |
| V2 | Overlapping images came too close to the footer; tidy mode still overlapped rows | Increased board height, revised secondary-piece positions, separated tidy grid rows; tested the tidy/loose action and inspected the full mobile board and context |
| V3 | Image pushed the project title and controls too far down | Limited desktop screen height; selected Moments and checked crossfade, updated project link and mobile letterboxing |
| V4 | Composition already balanced; needed subtle type feedback | Added restrained typographic shift; hovered Product Drop and checked corresponding masked image and highlighted row; verified mobile layout |
| V5 | Artwork exceeded stage height and obscured the controls | Explicitly bounded desktop result height; tested Product preset, changed image and values; verified mobile controls remain below the artwork |

Native selector tested with keyboard, updating the URL to v4. Navigating to /en without a query restored the saved v4. All primary navigation and project links stay conventional. Reduced motion is implemented via CSS and Motion preferences; OS-level emulation was not performed.

Final checks: TypeScript, targeted ESLint and production build passed. Started the production build temporarily on port 3100 and checked /es, /en and both URLs with ?hero=v5: each served the original home, with no experimental selector. Stopped that temporary server afterwards; localhost:3000 remains the development preview. Tested a range using the End key: value changed to 100, the result updated to Moments, and its case-study link opened the correct existing project. Returned the development preview to V0 after testing; no final direction was selected or published.


## KAMPUS teaser preview — 15 December 2026

The second retained home option (internally V3) now uses a silent video only for Product Drop. Other selections and the original V0 keep their images; case-study content is unchanged.

Source: `tp-guada-teaser2.mp4` (60 s, 1920 × 1080) supplied in the local Desktop. Selected source interval 5–16.5 s: Cruiser 50, Orbit 60 and Groove 70. Exported at 24 fps with a 0.45 s crossfade back to the beginning, yielding an 11.042 s loop. The source is not bundled with the site.

| Local asset | Dimensions | Bytes |
| --- | --- | --- |
| `public/videos/product-drop/tunnel-preview.mp4` | 1280 × 720 | 1,492,437 |
| `public/videos/product-drop/tunnel-preview-mobile.mp4` | 768 × 432 | 693,830 |
| `public/images/projects/product-drop/tunnel-preview-poster.webp` | 1280 × 720 | 54,724 |

H.264, yuv420p, MP4 faststart, no audio track. Desktop uses CRF 27, mobile CRF 28. A VP9 trial was larger than the MP4 at the tested settings, so it is not shipped. Exactly one variant is attached, chosen at first playback with the 700 px breakpoint.

The responsive poster loads first and remains behind the video. No video source is attached until the poster is ready and at least 20% of the preview is visible. Playback is muted and inline, with a labelled play/pause button in both languages. Leaving the viewport or hiding the document pauses playback; switching projects removes the video and its source. Reduced-motion, Save-Data and 2G preferences prevent automatic loading; an explicit Play action can opt in. Browser autoplay denial or media failure leaves the poster available.

Rendered checks: 1440 × 900 desktop and 390 × 844 mobile; correct file selection, three-model loop, pause/resume, pause offscreen, video removal on project selection, English labels and V0 isolation. No horizontal mobile overflow. TypeScript and targeted ESLint passed. Reduced-motion/network preferences are implemented but were not emulated in browser QA. No production network or Core Web Vitals benchmark was performed; the video adds the transfer listed above plus decoding work.

Research: [web.dev video performance](https://web.dev/learn/performance/video-performance) and [MDN video element](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/video). Deferring the source is intentional: `preload="none"` alone does not prevent loading when playback is requested.


## V2 entry without loader — 15 December 2026

The signature loader was removed at the user’s request. V2 opens directly into the home, retaining the slower staggered entrance (title 1.15 s and image 1.25 s). The hero’s halftone grid and pointer response remain. KAMPUS playback returns to its existing visibility/poster readiness rules, without an introductory gate. V1 is unchanged.


## V2 local development indicator

`devIndicators: false` remains configured, but Next 16.4 still displays the orange Insights badge. A development-only helper inserts one scoped rule inside the Next DevTools shadow root to hide `#devtools-indicator`. It does not hide the portal or change console logging or runtime/build error panels. The selector is specific to this installed Next version and should be rechecked on upgrades. V1 is unchanged.

Verified on a full reload of `/es`: zero loader elements, retained 1.15 s title entrance, hidden DevTools badge, no console errors. TypeScript and targeted ESLint passed.


## V2 featured-project carousel

The hero’s portfolio/resume actions are replaced by 44 px previous/next chevron buttons. They loop through the same selection as the project index and accept Left/Right keys while focused. The media moves horizontally over 700 ms: next enters from the right as the current project leaves left; previous reverses direction. Reduced motion switches immediately. Title, count, case link and the white index-rule segment use the same active selection.

KAMPUS Product Drop is now first and initially selected, followed by Moments, the design system, Goal Scream Challenge and GuitarraVisual. The previous/next previews use static images at 24% opacity with 2 px blur, avoiding additional video playback.

The selected rectangle preserves its original content width. A viewport-wide gallery places the neighboring panels outside that container, reaching the page edges with a 24 px gap. The side previews are vertically centered at 80% of the active project’s height. Container units derive the central width from the actual hero content, including its 1344 px maximum. At mobile widths the original full-width media remains, so the outside previews are offscreen/hidden. The chevrons align to the right content edge.

Verified at 1280 px: central media remains 1184 px wide with 48 px side margins. At 1680 px it remains 1344 px wide while the gallery spans 0–1680 px. At 390 px the central media remains 390 px wide with no horizontal page overflow. Tested both slide directions, circular navigation, rapid changes, keyboard input, index synchronization and KAMPUS first in Spanish and English. Browser console has no errors. TypeScript and targeted ESLint passed. Changes are confined to V2.


## Product Drop case study — shutter interaction clip

The case study uses `includeIntro` on the shared `KampusPreview` component. Its source is `KAMPUS-FOOTWEAR-TEASER-V8-1080p.mp4`, interval 3–18.5 seconds: cursor reveal through the closed shutter, opening, then Cruiser 50, Orbit 60 and Groove 70. The 15.5-second silent exports are H.264/yuv420p, 24 fps, MP4 faststart, 1280 × 720 (CRF 27) and 768 × 432 (CRF 28), with no cropping. A matching first-frame poster is local.

Only `includeIntro` selects `tunnel-intro-v8*.mp4` and its poster. The home continues to use its original `tunnel-preview*.mp4` assets and poster.
