# Fluxurious Tech redesign (assignment)

A rebuild of fluxurioustech.com with improved About and Projects pages. It is an assignment by Allen and is not affiliated with the studio. The phone, email and WhatsApp are the studio's own public details. Team, testimonials, case-study results and prices are placeholders, labelled as such on the page.

**Live: <https://allen-fluxurious-redesign.vercel.app>**

## Live details

| | |
|---|---|
| Address | https://allen-fluxurious-redesign.vercel.app |
| Released | 24 December 2026, from commit `6bdc95d` |
| Hosting | Vercel, project `allen-fluxurious-redesign`, no custom domain |
| Built with | Next.js 16, React 19, TypeScript, Tailwind CSS 4 and hand-written WebGL. No other runtime packages |
| Search engines | Told to stay away, because this is not the studio's official site |
| Contact form | A demo: it sends and saves nothing |
| Cookies and tracking | None |

Checked on the live address: all seven page types load, unknown addresses return 404, HTTP redirects to HTTPS, the security headers are present, and there are no browser errors or requests to other sites.

### Live site compared with this redesign

Original → redesign. Both measured over the internet on 24 December 2026 with Lighthouse 13.9.1, phone profile, one run per page. Performance moves by several points between runs.

| Page | Performance | Main content appears | Page weight | Accessibility |
|---|---|---|---|---|
| Home | 60 → **83** | 8.2 s → **1.3 s** | 11,432 KB → **448 KB** | 94 → **100** |
| About | 65 → **99** | 7.0 s → **1.1 s** | 1,850 KB → **470 KB** | 98 → **100** |
| Services | 60 → **96** | 5.5 s → **2.0 s** | 1,528 KB → **422 KB** | 98 → **100** |
| Projects | 67 → **84** | 6.8 s → **1.1 s** | 20,465 KB → **379 KB** | 98 → **100** |
| Pricing | 63 → **95** | 6.9 s → **1.8 s** | 1,528 KB → **488 KB** | 98 → **100** |
| Contact | 72 → **99** | 5.5 s → **0.9 s** | 1,528 KB → **323 KB** | 98 → **100** |

Every change with its test, result and business value is in [docs/REDESIGN_LOG.md](docs/REDESIGN_LOG.md). What was checked before release, and what is still open, is in [docs/PRODUCTION_CHECKLIST.md](docs/PRODUCTION_CHECKLIST.md). Release and rollback steps are in [docs/RUNBOOK.md](docs/RUNBOOK.md).

## Run it

Requires Node.js 20.9 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. For the production version run `npm run build`, then `npm start`. After a build, `npm test` checks the finished pages and `npm run lint` checks the code.

## What I improved and why

The measured before and after for each item is in [docs/REDESIGN_LOG.md](docs/REDESIGN_LOG.md).

### About

| Before | Now | Why |
|---|---|---|
| "7 Days average delivery" next to 4-week sprints elsewhere | 4 weeks, 4 demos, 1 lead, 100% ownership | One promise that matches the rest of the site |
| A heading, a quote and four stats | A drawn studio, story, what the studio doesn't do, a weekly timeline with a circuit board built beside it, values and team | Visitors come to About to learn who does the work and how |
| No next step | Start a project, See our work and See pricing | A convinced reader can act straight away |

### Projects

| Before | Now | Why |
|---|---|---|
| Six one-line cards | Eight case studies with problem, build, stack, timeline and result | Shows what changed for the client |
| No filters | Search, filters with counts, grid or list view, a shareable address and a helpful empty state | People can find work like theirs and send it on |
| No detail pages | One page per project at `/projects/<name>` | Interested visitors can go deeper |
| Home and Projects listed different projects | Both read the same list | No dead ends |

### Other pages

- **Home:** an animated scene of someone turning a brief into an idea, a silk rope wound from each discipline, a board built week by week, and four gold devices whose interface gathers out of particles. The headline now says 4-week sprints instead of "MVPs Built in 1 Week", which the roadmap contradicted.
- **Services:** a marked index beside stacked service blocks. Each service names what you receive at the end, so the eight cards are easier to compare.
- **Pricing:** sample starting prices, a scope estimator and a comparison table. The old page said "Transparent" but had no prices.
- **Contact:** a looping scene of a studio person taking your call, with a pause button, large contact rows with copy buttons, labelled fields, an error beside each field and a clear note that this demo sends nothing.

### Every page

- One design system for type, spacing, color and components: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- No axe violations on the seven pages checked, visible keyboard focus, and no sideways scroll at 360 px or with text at 200%.
- All content is in the HTML, so every page reads fully with JavaScript off. The only picture files are renders of the site's own 3D models, used where 3D cannot run.
- Cursor effects and 3D rest when nothing moves, and stay still for people who ask for reduced motion.

## Pages

| Address | Page |
|---|---|
| `/` | Home |
| `/about` | About (improved) |
| `/projects` and `/projects/<name>` | Projects (improved) |
| `/services`, `/pricing`, `/contact` | Services, Pricing, Contact |
