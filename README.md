# Fluxurious Tech redesign (assignment)

A rebuild of fluxurioustech.com with improved About and Projects pages. It is an assignment by Allen and is not affiliated with the studio. The phone, email and WhatsApp are the studio's own public details. Team, testimonials, case-study results and prices are placeholders, labelled as such on the page.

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
