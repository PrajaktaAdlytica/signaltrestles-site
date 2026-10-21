# SignalTrestle design QA — visual refinement 1.1

Date: 21 October 2026. Implementation: http://127.0.0.1:4390
User direction: remove all tilted cards and artwork; retain the supplied hero image; add related imagery, distinct section backgrounds and meaningful interaction.

## Latest correction — hero sharpness

The user flagged the enlarged screenshot crop as blurry. Replaced its presentation with a built-in image_gen restoration of just the hero composition: public/assets/hero-atlas-hd.png (1293 × 1216). This is a regenerated derivative, not an unchanged source. The original remains preserved. Rendered image measured 843.31 × 799.55 CSS pixels at a 1440px viewport, removing source enlargement. Production desktop screenshot: qa/hero-sharp-desktop.png. Mobile 390px map-note open/close verified; production build passed. The original fidelity notes below describe the preceding revision.

## Source and comparison evidence

Source: public/assets/selected-direction.png, the supplied 1086 × 1448 PNG.
SHA-256 comparison confirms the source file is copied byte for byte. CSS crops the right-hand hero artwork from the complete mockup; responsive scaling and a narrow edge mask blend it into the live page. The map, graph and source labels have not been redrawn. Live HTML provides the headline, body copy, navigation, buttons, disclosures and accessible map-note controls.

Desktop viewport: 1440 × 900; mobile: 390 × 844. Source proportionally normalized to 1440px wide and compared at the same viewport height.
Full comparison: qa/refinement-source-comparison.png.
Artwork detail comparison: qa/refinement-artwork-comparison.png.
Both combined images were visually inspected. Original map composition and the quiet serif/pine/ivory direction are retained. Live typography, logo and functional controls are intentional adaptations. The supplied raster retains its original resolution limitations.

## Implemented refinement

- Removed card rotation; no rotate, skew or perspective transform rules remain in active source. Replaced tilted archival artwork with straight overhead sheets.
- Four new original raster illustrations: watershed atlas, civic atlas, evidence atlas and night atlas. Generated prompts accompany the masters.
- Distinct paper, sage, archival and deep-pine chapters. Product heroes use straight framed interfaces over related cartography. Platform, solution and resource cards now carry appropriate imagery.
- Homepage includes interactive map explanations, ED/wastewater chart tabs, three evidence perspectives, expandable source context, denominator explanation and a five-stage native-scroll investigation.
- Selectable architecture stages and approval simulation retain the synthetic-only boundary. Existing content, routes and complete source brief remain preserved.
- Updated interactive brand manual, design-token package, asset manifest and component source.

## Findings and verification

[P2, resolved] Small mobile story controls caused horizontal overflow. Equal minmax(0,1fr) columns, narrower padding and correctly sized labels restored the 390px layout.
[P2, resolved] The expanded source note inherited pale text from the dark chapter. White-panel paragraph colors are now explicitly set; the corrected dark-on-light note was visually inspected.

Latest screenshots:
- qa/refinement-home-desktop.png
- qa/refinement-home-mobile.png
- qa/refinement-evidence-desktop.png
- qa/refinement-story-desktop.png
- qa/refinement-product-desktop.png
- qa/refinement-mobile-product.png

Checks performed:
- Eleven refined mobile page families checked for body overflow and failed images; results in qa/refinement-mobile-routes.json. No overflow or broken images found in that pass.
- Final production homepage rechecked at 390px: body width equals viewport. Below-fold lazy imagery retains normal deferred loading.
- Reporting-lag and uncertainty map controls open explanatory content; close control works. Mobile uncertainty explanation fits its viewport.
- ED/wastewater controls update chart, units and explanatory text. Evidence tabs update the illustration and associated context.
- Source rows expand and collapse. Denominator explanation opens through its native details control.
- Native scroll advances investigation stages; sticky desktop content remains within the intended viewport. Existing direct step controls remain available.
- Architecture selection changes explanatory text. Platform module navigation reaches the corresponding page.
- Current production homepage and product views have no captured console errors.
- npm run build passed after final source changes.
- npm run test:sites: 4 passed, 0 failed.
- No rotated or skewed elements remain in source. The supplied hero asset checksum matches the original.

Earlier synthetic-demo, form, motion, navigation and export checks are recorded separately in qa/design-qa-v1.0.md. Those features were preserved; this document does not claim a fresh exhaustive re-test of unchanged functionality.

## Fidelity review

Typography: self-hosted Newsreader 400 and Manrope; light display weight, aligned reading edges and restrained line lengths.
Layout: max1280px grid, responsive gutters, straight panels, small radii and fine borders. Desktop and mobile evidence captured.
Colors: pine/ivory/sage with clay accents; darker secondary text. Status information includes text. No formal accessibility certification is claimed.
Images: original supplied hero used as requested; four distinct new cartographic illustrations, all fictional. Texture opacity reduced to keep typography readable.
Content: all five proposed modules and existing brief coverage retained. No fabricated customers, clinical outcomes, live feeds or external sends.

## Scope

This is a local concept preview. Inquiry handling and authentication remain demo-only. Hosting, custom domain, live backend and approved operating legal copy remain launch work.

final result: passed


## The Wider View intro — 21 October 2026

Added a 20-second Remotion introduction above the homepage hero. Original generated fictional estuary imagery moves from a place to its wider landscape, then changes into ivory relief. The subject remains public-health surveillance. Desktop and portrait compositions are available in Studio.

Verified in browser: desktop 1440×900 and mobile 390×844; legible type, pause freezes progress, play resumes, explicit reduced-motion opt-in, static reduced-motion frame, Continue to website focuses the hero title. No forced scroll or loop. Playback pauses when the section leaves view.

The in-site film is a directly embedded Remotion composition. MP4 export was attempted but local Chromium failed with Target closed; no standalone intro MP4 is claimed. The earlier 12-second brand-film MP4 is a separate asset.

Production verification: `npm run build` passed; `npm run test:sites` passed all 4 tests. Production preview renders the new intro at port 4390.

## Intro playback correction
The silent Remotion player now starts muted to avoid waiting for a browser audio-context permission. Visibility and intersection changes resume intended playback while respecting explicit pause, completion, and reduced motion. The homepage intro is before the sticky header; other pages keep their existing navigation.

## Automatic intro-to-hero transition
After completion: 350ms closing hold, 1700ms quintic smoothstep scroll. Navigation height is measured for the destination. Wheel, touch, pointer, keyboard or hiding the tab cancels the transition. Reduced motion disables automatic scrolling. Production build passed. Browser confirmed 20-second completion, hero top 70.94px beneath 71px navigation, and focus on hero-title.

## Lenis + GSAP scroll additions
Lenis 1.3.27 installed and synchronized with the GSAP ticker. GSAP SplitText adds masked word cascades; ScrollTrigger replays entrance/reverse in both directions. Alternate directional rows, image curtains and copy reveals cover six previously untreated homepage sections and untreated marketing-page sections. Existing Motion Reveal sections and Story are excluded using explicit ownership checks.

Browser checks: down/up re-entry, /data-sources client navigation, readable accessible heading labels, reduced-motion teardown (zero split words, zero new GSAP sections, Lenis removed), mobile 390px without horizontal overflow. Production build and 4 Sites tests passed. Forms, legal, auth, demo and brand-tool pages excluded. Reference: https://github.com/darkroomengineering/lenis

## Slower scroll-scrubbed reveals
Replaced timed toggle actions with scrub: 0.7 and linear scroll-driven progress. Headings use 94%→24% viewport positions, 0.17 word staggering and deeper masked travel; image curtains use 98%→18% with 60px movement. Rows alternate up to 100px with staggered scroll offsets. Existing motion-owned sections remain untouched.
Browser verification: heading remained partially revealed at a fixed scroll position; scrolling forward completed all words, scrolling back returned the final words to partial opacity. No console errors. Production build passed.


## All-page scroll coverage — 21 October 2026

Replaced legacy timed Reveal wrappers with one GSAP scroll owner and removed route exclusions. Every route uses the slower bidirectional scrub treatment. Headings use masked word cascades, visuals use curtains, and lists use staggered directional entrances. Preserved the intro and existing investigation choreography. Forms and demo controls use unclipped entrances, with immediate keyboard-focus visibility. Pointer focus no longer moves a button during a click. Lazy route mounting is observed.

Browser audit: 31 routes, 120 main content roots, zero uncovered roots. One investigation root retains its existing sequence. The footer is also animated. See qa/scroll-route-coverage.json. Checked client-side demo navigation, reviewer tabs, contact input, pointer and keyboard reduced-motion switching; no browser console errors. Mobile methodology page at 390 × 844 had no horizontal overflow. Saved desktop and mobile screenshots.

Validation: npm run build passed; npm run test:sites passed all four tests. Preview: http://127.0.0.1:4390/. Changes are local, not deployed.


## Reveal visibility correction
The previous all-page treatment kept content concealed too far into the viewport. Removed image clipping and shortened entrance ranges to finish at 68–82% of viewport height. Initially visible content is fully shown. Reduced scrub lag to 0.3 seconds and heading stagger to 0.06. Verified governance rows fully opaque, platform heading immediately visible, and mobile methodology reading area fully opaque without horizontal overflow. Build and four tests pass.
