# Project context: fluxurious-redesign

Keep this under 80 lines and update it with the change that alters it.

## Purpose
Assignment: rebuild fluxurioustech.com and improve About and Projects. Not affiliated. Local only: no push or deploy without the owner's OK.

## Architecture
- Next.js App Router, every page prerendered. Pages are in `src/app`, shared components in `src/components`.
- `src/data/projects.ts` is the only project list; Home, Projects and the detail pages read it.
- `src/data/site.ts` holds `SPRINT_WEEKS` and the roadmap; About, Pricing and the cards use them.
- `src/data/pricing.ts` holds the sample plans, add-ons and comparison.
- 3D is raw WebGL2 in `src/components/three-d` (hardware, devices, rope). `Scene3D` runs a scene and falls back to `public/stills`. Cursor and circuit effects are in `src/components/effects`.

## Conventions
- Follow `docs/DESIGN_SYSTEM.md`: tokens and `type-*` classes, no raw colors in components.
- Pictures are inline SVG, CSS or WebGL. The only image files are renders of our own models in `public/stills`; render them again if a model changes.
- Placeholders (team, quotes, results, prices) must stay labelled.

## Commands
- `npm run lint`, `npx tsc --noEmit`, `npm run build`, then `npm test` (reads `.next`, so build first).

## Known pitfalls
- `next dev` and `next build` rewrite `next-env.d.ts`; do not commit that change.
- Headless Chrome has no graphics chip by default, so 3D shows its pictures there. Pass `--ignore-gpu-blocklist --enable-gpu --use-angle=gl-egl` to test the real scenes.
- The Projects page renders the grid twice in code: the no-JavaScript fallback in `page.tsx` and `ProjectFilter.tsx`. Change both.
- `docs/redesign-log.csv` and `docs/REDESIGN_LOG.md` hold the same rows. Change both.
