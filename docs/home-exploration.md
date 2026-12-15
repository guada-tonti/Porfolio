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


## V2 signature introduction — 15 December 2026

Home entry now draws the existing Guada Tonti SVG using the existing centerline masks. The signature is 156 px wide on desktop and 112 px on mobile, roughly 30% smaller than the first loader proposal. The loader reuses PixelField for the hero’s halftone grid and quiet violet/pink/aqua pointer trail. PixelField accepts a marked host as well as the original hero section and disposes its listeners when the overlay leaves.

The logo waits for its image, including a cached-image check after hydration, writes for 1.85 s, holds for 200 ms and fades out over 400 ms. A bounded fallback prevents an image or animation event from leaving the overlay open. The page prepares its poster underneath; CSS entrances stay paused and the video has no source until the introduction finishes. Hero entry is slower: title 1.15 s, image 1.25 s, with subsequent metadata and navigation staggered behind them. The header logo stays static so it does not repeat the signature.

Skip/Omitir and Escape bypass the introduction and its entrance choreography. Reduced motion bypasses it through CSS and a preference listener. The introduction runs once per mounted locale layout; a full reload replays it. Internal pages are not covered by a loader.

Rendered reviews: desktop at 1280 × 720 and mobile at 390 × 844, Spanish and English. Observed the writing in progress, full signature, grid and pointer response, transition stages and completed home. Refined the image fade to start after the title. Verified cached-logo startup, no video source during the loader, desktop/mobile video selection after completion, Skip and Escape, no mobile overflow and no browser console errors. TypeScript and targeted ESLint passed. Reduced-motion behavior is implemented but was not emulated in browser QA. V1 remains at commit `5b5252c` without changes from this work.
