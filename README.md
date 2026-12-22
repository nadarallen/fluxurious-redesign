# Assignment redesign of fluxurioustech.com (not affiliated)

## Brief
Recreate the site and improve any two pages. The written brief and deadline were not in
the email; they may be on Superset (check there).

## Plan
- **About:** team, story, values, process, and a fix for the "7 Days average delivery"
  stat that clashes with "4-week sprints".
- **Projects:** case-study cards (problem, result, stack, timeline) and a list matching
  the home page.
- **Pricing:** backup page if one of the two changes.

## Assets
Placeholders only. No copied logos, images or text.

## Run
Requires Node.js 20.9 or newer.

```sh
npm install && npm run dev
```

Then open http://localhost:3000. Production build: `npm run build`, then `npm start`.
Lint: `npm run lint`. There are no tests yet.

## Routes
| Route | Page |
|---|---|
| `/` | Home |
| `/about` | About Us (chosen for redesign) |
| `/services` | Services |
| `/projects` | Projects (chosen for redesign) |
| `/projects/[slug]` | Project detail |
| `/pricing` | Pricing (backup) |
| `/contact` | Contact Us |
