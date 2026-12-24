# Redesign log

Before is the live site as measured on 24 December 2026. After is this repo's production build on the same laptop. The same rows are in [redesign-log.csv](redesign-log.csv).

## What the redesign is worth

| | Live site | Redesign | Why it matters |
|---|---|---|---|
| Delivery promise | 1 week, 7 days and 4 weeks | 4-week sprints everywhere | One promise a client can hold the studio to |
| About | 2 headings, 4 unsourced stats | Story, process, values, team, call to action | Shows who does the work and how |
| Projects | 6 one-line cards | 8 case studies with filters and detail pages | Shows results, not only names |
| Home and Projects lists | 3 projects in common | One shared list | No dead ends |
| Pricing | "Transparent", no prices | 3 starting prices (samples) | Visitors can qualify themselves |
| axe violations | On 6 of 6 pages | None on the 7 pages checked | Usable by more people |
| Scripts plus background image | About 955 kB | About 186 kB, no images | Quicker on mobile data |

The business impact column is a reasoned expectation, not a measured result. Load times are left out: the live site was measured over the internet and this build on the same machine, so the two are not comparable.

Placeholders the studio would need to replace: team, testimonials, case-study results and prices.

## Tools

| Tool | Used for |
|---|---|
| axe 4.12, Chrome through agent-browser, curl | Audit of the live site, checks on this build |
| UI UX Pro Max | Design system, filter, empty-state and motion rules |
| `npm test` | 8 checks on the built pages |
| Code0 | Not used yet: its agents run only inside the IDE, signed in to the owner's account |
| Lighthouse | Not run: it is not installed |

## Rows

### R-01 · Home, all · content

**Problem:** The home title and h1 promise "MVPs Built in 1 Week" while the roadmap and other pages sell 4-week sprints

- **Found with:** Manual
- **Test:** Read titles, h1s and roadmap on all pages; test: old delivery claims are gone
- **Before:** 1 week and 4 weeks both claimed
- **Fix:** One number, SPRINT_WEEKS, feeds every page; home h1 now says 4-week sprints
- **After:** Test passes on all 14 pages
- **Impact:** A buyer gets one promise the studio can keep, so the first call starts with trust instead of a correction
- **Status:** Done
- **Commit:** 27542ff, be9f82f

### R-02 · About · content

**Problem:** "7 Days average delivery" clashes with 4-week sprints; 150+ and 50+ totals have no source

- **Found with:** Manual
- **Test:** Compared the stats with Services and the roadmap
- **Before:** Three different delivery times across the site
- **Fix:** Stats describe the process: 4 weeks, 4 demos, 1 lead, 100% ownership. Small pieces are named separately as 3 to 7 days
- **After:** Stats, roadmap and pricing agree
- **Impact:** Claims a client can check are more believable than round totals
- **Status:** Done
- **Commit:** d36ff38

### R-03 · About · content

**Problem:** Thin page: a heading, a quote and four stats. No people, process or next step

- **Found with:** Manual
- **Test:** Listed headings and sections
- **Before:** 2 headings, 0 team members, no process
- **Fix:** Story, what we don't do, week-by-week process, values, team cards (placeholders) and a call to action
- **After:** 7 sections, each with its own h2
- **Impact:** Answers who will build this and how it will go, which About visitors come to check
- **Status:** Done
- **Commit:** d36ff38

### R-04 · About · UI/UX

**Problem:** No visual hierarchy: nothing to scan, no clear next step

- **Found with:** Manual
- **Test:** Screenshots at 360 and 1440 px
- **Before:** No call to action in the page body
- **Fix:** Hero with two actions, stat row, two-column story, timeline, cards, closing band. One primary button per section
- **After:** Every screenful has a heading and a purpose; actions at the top and bottom
- **Impact:** A reader who skims still leaves with the offer and a way to start
- **Status:** Done
- **Commit:** d36ff38, 08b4ba6

### R-05 · Projects · content

**Problem:** Six one-line cards with no problem, result or timeline

- **Found with:** Manual
- **Test:** Read all cards
- **Before:** 0 of 6 cards say what changed for the client
- **Fix:** 8 case studies with problem, what was built, stack, timeline and result, labelled as illustrative
- **After:** 8 of 8 cards show all parts; test covers each detail page
- **Impact:** Work is presented as evidence of solving problems, not as a list of names
- **Status:** Done
- **Commit:** 27542ff, 66080ca

### R-06 · Home, Projects · content

**Problem:** Home features Aarohan and Student Dashboard, which Projects does not list; Projects has three that Home never shows

- **Found with:** Manual
- **Test:** Compared both lists; test: home projects are a subset of Projects
- **Before:** 5 on Home, 6 on Projects, 3 in common
- **Fix:** Both pages read one data file
- **After:** 5 featured on Home, all among the 8 on Projects
- **Impact:** No dead ends for a visitor looking for the project they just saw
- **Status:** Done
- **Commit:** 27542ff, be9f82f

### R-07 · Projects · UI/UX

**Problem:** No detail pages: cards lead nowhere

- **Found with:** Manual
- **Test:** Followed the cards
- **Before:** 0 detail pages
- **Fix:** /projects/<slug> for each project, with a facts panel, week-by-week list, previous and next links
- **After:** 8 static pages, unknown slugs return 404
- **Impact:** Interested buyers can go deeper and reach a contact button from every case
- **Status:** Done
- **Commit:** 66080ca, 08b4ba6

### R-08 · Projects · UI/UX

**Problem:** No way to narrow the work to a relevant type

- **Found with:** Manual
- **Test:** Clicked each filter, reloaded, opened a wrong category, used the keyboard
- **Before:** No filters
- **Fix:** Category filters with counts, state kept in the URL, spoken result count, empty state with a way back
- **After:** 2 of 8 shown for App Development, kept after reload; a wrong category shows the empty state
- **Impact:** A prospect can send a colleague a link to just the relevant work
- **Status:** Done
- **Commit:** 66080ca

### R-09 · Projects · UI/UX

**Problem:** Every card has equal weight and the last row can be left with a hole

- **Found with:** Manual (our first build)
- **Test:** Screenshots at 1440 px
- **Before:** Uneven link positions, one empty grid cell
- **Fix:** First project is a wide featured card, links align at the card bottom, stack is plain text
- **After:** 8 projects fill a 3 by 3 grid
- **Impact:** The eye gets a starting point, so the strongest case is read first
- **Status:** Done
- **Commit:** 08b4ba6, 14a9c72

### R-10 · Pricing · content

**Problem:** Page is titled "Transparent" but shows "Custom Scope" and no prices

- **Found with:** Manual
- **Test:** Read the cards; test: at least three amounts and a sample note
- **Before:** 0 prices
- **Fix:** Starting prices, what is included and what moves the price. Marked as samples, not the studio's real rates
- **After:** 3 prices, sample note visible
- **Impact:** Visitors can qualify themselves before writing. The studio must supply its real numbers
- **Status:** Done
- **Commit:** be9f82f

### R-11 · All · UI/UX

**Problem:** No consistent system for type, spacing and color

- **Found with:** Manual
- **Test:** Compared pages; wrote docs/DESIGN_SYSTEM.md first, guided by UI UX Pro Max
- **Before:** Sizes and spacing vary by page
- **Fix:** Tokens, type scale and shared components used by every page
- **After:** One set of components across all pages
- **Impact:** A consistent site suggests consistent work
- **Status:** Done
- **Commit:** c46da15, e276ca0

### R-12 · All · accessibility

**Problem:** Heading levels are skipped

- **Found with:** axe
- **Test:** axe 4.12 on each page; test: heading order
- **Before:** heading-order violation on 6 of 6 pages
- **Fix:** One h1 per page and headings in order
- **After:** 0 axe violations on the 7 pages checked, at 360 and 1440 px
- **Impact:** Screen-reader users and search engines can follow the page
- **Status:** Done
- **Commit:** be9f82f, 011c619

### R-13 · Home · accessibility

**Problem:** Content outside landmarks

- **Found with:** axe
- **Test:** axe region rule
- **Before:** 26 elements
- **Fix:** All content sits in header, main or footer
- **After:** 0
- **Impact:** Assistive tools can jump straight to the content
- **Status:** Done
- **Commit:** 27542ff

### R-14 · All · accessibility

**Problem:** Text over gradients: contrast could not be confirmed

- **Found with:** axe (needs review), then calculated
- **Test:** Worst-case contrast for each text color over the brightest glow
- **Before:** 57 elements unconfirmed on Home
- **Fix:** Color tokens chosen for contrast; brand purple is never used under white text
- **After:** Lowest text contrast 6.98:1 (WCAG AA needs 4.5:1)
- **Impact:** Readable on cheap screens and in sunlight, where many visitors are
- **Status:** Done
- **Commit:** e276ca0

### R-15 · Contact, all · accessibility

**Problem:** Focus was hard to see on form fields, and closing the mobile menu lost it

- **Found with:** Manual (our build)
- **Test:** Tabbed through the menu, cards and form
- **Before:** Fields had a thin border only; Escape dropped focus to the page
- **Fix:** Same focus ring everywhere; Escape returns to the Menu button
- **After:** Ring visible on every control tested; focus returns to Menu
- **Impact:** Keyboard users can finish the enquiry form
- **Status:** Done
- **Commit:** 5ab58a1, 4ab58d5

### R-16 · Contact · UI/UX

**Problem:** The assignment form must not pretend to send

- **Found with:** Manual
- **Test:** Submitted it empty and filled in
- **Before:** Not applicable
- **Fix:** Labelled fields, errors beside each field, focus on the first error, clear demo message
- **After:** 3 errors shown when empty; the message says nothing was sent
- **Impact:** Clear errors mean fewer abandoned enquiries
- **Status:** Done
- **Commit:** be9f82f

### R-17 · All · performance

**Problem:** Text stays invisible until scrolled into view

- **Found with:** Manual script
- **Test:** Counted elements at opacity near 0 on load
- **Before:** Home 94, Services 199, Pricing 78, Projects 24, About 2
- **Fix:** No scroll reveals. Motion is limited to hover and a 200 ms card entrance, off under reduced motion
- **After:** 0 hidden elements on the pages checked (About)
- **Impact:** Nobody sees a blank section on a slow phone
- **Status:** Done
- **Commit:** 27542ff, 66080ca

### R-18 · All · performance

**Problem:** 635 kB background image and about 320 kB of scripts

- **Found with:** Browser network log
- **Test:** Transferred size per page
- **Before:** About 955 kB for those two
- **Fix:** CSS and inline SVG in place of images; most pages are server components
- **After:** About 180 to 186 kB of scripts (gzip), 7 kB CSS, no raster images
- **Impact:** Faster first view on mobile data
- **Status:** Done
- **Commit:** 27542ff

### R-19 · All · performance

**Problem:** SEO: without JavaScript the pages are an empty shell

- **Found with:** curl
- **Test:** Read the raw HTML
- **Before:** Only the title is present
- **Fix:** Every page is prerendered
- **After:** All 8 projects and all text are in the HTML; tests read the raw HTML
- **Impact:** Search and link previews can read the content
- **Status:** Done
- **Commit:** 66080ca, 011c619

### R-20 · All · content

**Problem:** SEO: every page has the same meta description and points its canonical URL at the home page

- **Found with:** Manual script
- **Test:** Compared title, description and canonical per page
- **Before:** 1 description and 1 canonical for 6 pages
- **Fix:** A title and description for each page. No canonical, because this build has no public address and is set to noindex
- **After:** 14 unique titles and descriptions
- **Impact:** Once live, each page can rank for its own topic instead of competing with Home
- **Status:** Done
- **Commit:** be9f82f, 011c619

### R-21 · All · UI/UX

**Problem:** SEO: a wrong address returns 200 with the normal shell

- **Found with:** curl
- **Test:** Requested /nope
- **Before:** HTTP 200
- **Fix:** Real 404 page with links to Projects and Home
- **After:** HTTP 404
- **Impact:** Broken links lead somewhere useful
- **Status:** Done
- **Commit:** 66080ca

### R-22 · Pricing · accessibility

**Problem:** Two h1 headings

- **Found with:** Manual script
- **Test:** Counted h1
- **Before:** 2
- **Fix:** One h1
- **After:** 1
- **Impact:** Clear page topic
- **Status:** Done
- **Commit:** be9f82f

### R-23 · Projects · UI/UX

**Problem:** On a phone the work started below the first screen

- **Found with:** UX review of our first build
- **Test:** Position of the first card at 360x800 and 1440x900
- **Before:** First card at 881 px on a phone
- **Fix:** Shorter hero, visible section title removed (kept for screen readers), disclaimer moved below the grid
- **After:** First card visible on the first screen at both sizes
- **Impact:** Visitors see proof of work before they have to scroll
- **Status:** Done
- **Commit:** 580f20a, 5fe46ee

### R-24 · About · UI/UX

**Problem:** Four large "Placeholder Name" headings made the team look unfinished

- **Found with:** UX review of our first build
- **Test:** Screenshots at 360 and 1440 px
- **Before:** Placeholder text was the loudest thing in the section
- **Fix:** The role is the heading; a small note marks the name as a placeholder. Values became plain columns instead of a fourth card grid
- **After:** Roles read first, placeholders still labelled
- **Impact:** Shows how the page works once real people are added
- **Status:** Done
- **Commit:** 580f20a

### R-25 · All · accessibility

**Problem:** Text enlarged to 200% pushed the page sideways

- **Found with:** UX review of our first build
- **Test:** Root font at 200% at 360 px on 8 pages
- **Before:** Up to 131 px of sideways scroll
- **Fix:** Columns can shrink, long words wrap, the header wraps
- **After:** 0 px on all 8 pages
- **Impact:** People who enlarge text can still read and buy
- **Status:** Done
- **Commit:** 580f20a, 5fe46ee
