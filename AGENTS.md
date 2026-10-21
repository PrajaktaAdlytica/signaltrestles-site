# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

Selected direction: Option 1, Field Atlas. Newsreader/Manrope, ivory/sage/pine/clay, original relief atlas and archival evidence imagery. Preserve transparent trestle identity. Synthetic-only concept, no external data or submissions. Use port 4387 bound to 127.0.0.1; port 4173 belongs to another local project.

21 October refinement: remove all tilt/rotation from every card/panel and decorative sheet. Use uploaded selected-direction.png hero artwork unchanged (CSS crop permitted to isolate its map). More distinct cartographic imagery and defined section backgrounds; keep interactions meaningful, responsive and accessible.

Hero quality correction: the user found the screenshot crop blurry. Use the dedicated restored hero-atlas-hd.png at its natural resolution with full-frame rendering. Preserve the original supplied image as reference, but do not revert to its enlarged crop.

Intro film: public-health surveillance confirmed (not homecare). Use the scenic, fictional community-to-ivory-relief story above the hero. No dashboards in the film. Preserve meaningful pause/skip/replay and reduced-motion fallback; do not replay continuously. After the film completes, smoothly scroll into the hero (350ms closing hold, 1.7s eased transition); respect reduced motion and let manual scrolling or interaction cancel the transition.

Scroll refinement: apply Lenis + GSAP scroll-scrubbed reveals across every page and section, including previous Reveal wrappers, legal, contact, auth, brand, resources and demo. No route exclusions. Use one GSAP owner instead of layering Motion on top. Preserve the intro and the investigation's existing five-step choreography. Observe lazy route mounting. Keep form controls usable and fully visible on focus. Respect reduced motion and keep cards straight.
