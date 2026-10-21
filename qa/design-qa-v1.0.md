# SignalTrestle design QA

Source visual truth: ../SignalTrestle-direction-1.png (selected option 1, 1086 × 1448 pixels).
Implementation: http://127.0.0.1:4390; development preview on port 4387.

## Evidence and normalization

Desktop CSS viewport: 1440 × 900, screenshot 1440 × 900 (1:1). Mobile: 390 × 844, 1:1.
Source mock resized proportionally to 1440px width, then its top 900px compared with the implementation hero. It is a concept board, not a pixel specification; additional content below the hero and exact county artwork differ intentionally.

Full comparison: qa/source-comparison-final.png (source and implementation in one image).
Focused typography comparison: qa/typography-comparison.png.
Rendered homepage: qa/home-desktop-final.png; mobile: qa/home-mobile-390.png.
Product: qa/queue-desktop.png, qa/record-desktop-final.png, qa/provenance-desktop.png, qa/blocked-mobile-final.png.
Identity: qa/brand-identity-desktop.png, qa/identity-mobile.png.
Form: qa/form-confirmation.png. Motion: qa/scroll-chapter.png, qa/film-contact-sheet.png.

## Findings and iteration history

- Initial source comparison: editorial Newsreader hierarchy, pine/ivory/sage palette, left-aligned copy and right-weighted relief atlas are preserved. Intentional adaptations: the newly generated fictional atlas, original trestle symbol, corrected synthetic labels and readable functional Recharts graphic. No raster UI imitation.
- [P2, resolved] The final chart tick was clipped at the right edge in the investigation detail. Increased plot right margin to28px and preserved start/end ticks. Revised screenshot qa/record-desktop-final.png visibly includes Oct17.
- [P2, resolved] Shared partner draft copy described the ambiguous scenario for other selected records. It now uses the selected record reason and reviewer. Browser test confirmed local approval attribution and reversible revocation; blocked approval remains disabled.
- [P2, resolved] Mobile CSS hid the concept-preview label. Restored it and retained the synthetic badge in a sticky demo topbar.
- [P2, resolved] Manual reduced-motion setting did not explicitly stop Motion reveal transforms. Reveal now listens to the preference event and uses immediate visible states. Browser check returned data-reduce-motion=true and story position=relative.

## Required fidelity surfaces

Typography: self-hosted Newsreader Variable400 and Manrope Variable; light editorial heading weight matches selected direction. Desktop hero wraps in two lines; mobile wraps naturally in three. Source vs implementation focus region inspected. Small supporting annotations are intentionally compact; no conformance certification is implied.

Layout: consistent max1280px reading grid, responsive gutters, fine borders and small radii. Desktop atlas composition and alternating light/pine chapters retained. No horizontal overflow in tested desktop or390px page families. Queue table uses an intentional contained horizontal scroll area on mobile.

Colors/tokens: pine #183E36, deep pine #122F2B, ivory #F5F3EB, sage #E6EBE0, field sage #B8C8AF and clay #AB6E57 consistently applied. Status labels accompany color. Formal contrast/assistive-technology certification remains outside this visual review.

Images: original relief atlas, archival layers, paper texture and transparent trestle mark; no borrowed Loadlume imagery. Sharp raster masters and custom favicon. Vector master is not claimed. The atlas is fictional, explicitly labeled.

Copy/content: all five proposed offers appear in order. Synthetic counts match ten fixture records. Suppression remains a visible gap. The source brief is preserved in full in the handoff. No invented customers, certifications, live integrations or efficacy claims. Inquiry and sign-in clearly explain local/demo limits.

## Interaction and build checks

- Fifteen desktop routes checked for rendered heading and page overflow; results in qa/route-checks.json.
- Mobile homepage, product page, inquiry, sign-in, report and brand manual checked at390px; no body overflow.
- Mobile menu opens and reaches sign-in; distinct route families render.
- Native scroll progresses investigation from step01 to03; each step also selectable.
- Queue status filter shows2 blocked records out of10.
- Source excerpt opens; reviewer approval is reversible; blocked reviewer action disabled.
- Inquiry form prepares a local summary with fictional test inputs; no transmission claimed.
- Reduced-motion setting removes pinning; preference reset after test.
- Remotion Player play/pause works. Exported H.264 MP4 decoded:360frames,12seconds,1280×720. Three representative scenes inspected.
- Brand ZIP and MP4 endpoints return HTTP200 with expected byte lengths.
- Production build passed; dependency splitting eliminates oversized chunk warning.
- Four hosting/SPA worker checks passed.
- Production home and brand routes checked after build: no console errors. Development Remotion Player emits its licensing reminder; no runtime error.
- Hover-fill directions verified in CSS. No automated pointer-hover assertion or full assistive technology audit claimed.

## Remaining launch work

Backend inquiry destination, real authentication, analytics, deployment/account connection, domain/name clearance and approved operating legal copy are not part of this local concept preview. No deployment or production-readiness claim is made.

final result: passed
