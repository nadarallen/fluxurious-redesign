# Project context: fluxurious-redesign

Keep this under 80 lines and update it with the change that alters it.

## Purpose
Assignment: rebuild fluxurioustech.com and improve About and Projects. Not affiliated. Local only: no push or deploy without the owner's OK.

## Architecture
- Next.js App Router, every page prerendered. Pages are in `src/app`, shared components in `src/components`.
- `src/data/projects.ts` is the only project list; Home, Projects and the detail pages read it.
- `src/data/site.ts` holds `SPRINT_WEEKS` and the roadmap; About, Pricing and the cards use them.
- Client components: `Navbar`, `ProjectFilter`, `ContactForm`. Everything else is a server component.

## Conventions
- Follow `docs/DESIGN_SYSTEM.md`: tokens and `type-*` classes, no raw colors in components.
- No image files. Pictures are inline SVG or CSS.
- Placeholders (team, quotes, results, prices) must stay labelled.

## Commands
- `npm run lint`, `npx tsc --noEmit`, `npm run build`, then `npm test` (reads `.next`, so build first).

## Known pitfalls
- `next dev` and `next build` rewrite `next-env.d.ts`; do not commit that change.
- The Projects page renders the grid twice in code: the no-JavaScript fallback in `page.tsx` and `ProjectFilter.tsx`. Change both.
- `docs/redesign-log.csv` and `docs/REDESIGN_LOG.md` hold the same rows. Change both.
