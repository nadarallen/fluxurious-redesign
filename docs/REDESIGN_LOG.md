# Redesign log

Before is the live site as measured on 24 December 2026. After is this repo's production build; the scores below come from the deployed site. The same rows are in [redesign-log.csv](redesign-log.csv).

## What the redesign is worth

| | Live site | Redesign | Why it matters |
|---|---|---|---|
| Delivery promise | 1 week, 7 days and 4 weeks | 4-week sprints everywhere | One promise a client can hold the studio to |
| First impression | Purple gradients | A person having an idea, then gold hardware in 3D | Visitors see a technology studio at once |
| Process | A list of weeks | A board built week by week as you scroll | People remember what they watched |
| About | 2 headings, 4 unsourced stats | Story, process, values, team, call to action | Shows who does the work and how |
| Projects | 6 one-line cards | 8 case studies with search, filters and detail pages | Shows results, not only names |
| Pricing | "Transparent", no prices | 3 sample prices and an estimator | Visitors can qualify themselves |
| axe violations | On 6 of 6 pages | None on the 7 pages checked | Usable by more people |
| Page weight, Home | 11,432 KB | 448 KB on a phone | Quicker on mobile data |

The business impact column is a reasoned expectation, not a measured result.

Placeholders the studio would need to replace: team, testimonials, case-study results and prices.

## Lighthouse 13.9.1

Original → redesign, both measured over the internet on 24 December 2026, phone profile, one run per page. The redesign is <https://allen-fluxurious-redesign.vercel.app>, built from `6bdc95d`.

| Page | Performance | Main content appears | Page weight | Accessibility |
|---|---|---|---|---|
| Home | 60 → **83** | 8.2 s → **1.3 s** | 11,432 KB → **448 KB** | 94 → **100** |
| About | 65 → **99** | 7.0 s → **1.1 s** | 1,850 KB → **470 KB** | 98 → **100** |
| Services | 60 → **96** | 5.5 s → **2.0 s** | 1,528 KB → **422 KB** | 98 → **100** |
| Projects | 67 → **84** | 6.8 s → **1.1 s** | 20,465 KB → **379 KB** | 98 → **100** |
| Pricing | 63 → **95** | 6.9 s → **1.8 s** | 1,528 KB → **488 KB** | 98 → **100** |
| Contact | 72 → **99** | 5.5 s → **0.9 s** | 1,528 KB → **323 KB** | 98 → **100** |

Performance moves by several points between runs. Home and Projects vary most, because their 3D and scenes keep the processor busy for a moment: local runs scored 95 and 93. The redesign scores 60 to 63 for SEO because it deliberately tells search engines to stay away.

## Tools

| Tool | Used for |
|---|---|
| axe 4.12, Chrome, curl | Audit of the live site, checks on this build |
| Lighthouse 13.9.1 | Speed, page weight and accessibility on both sites |
| `npm test` | 13 checks on the built pages |
| Code0 | Not used yet: its agents run only inside the IDE, signed in to the owner's account |

The Skill column names the design or engineering skill whose guidance shaped each change. For the first rows it was filled in afterwards.

## Rows

### R-01 · Home, all · content

**Problem:** The home title and h1 promise "MVPs Built in 1 Week" while the roadmap and other pages sell 4-week sprints

- **Found with:** Manual
- **Test:** Read titles, h1s and roadmap on all pages; test: old delivery claims are gone
- **Before:** 1 week and 4 weeks both claimed
- **Fix:** One number, SPRINT_WEEKS, feeds every page; home h1 now says 4-week sprints
- **After:** Test passes on all 14 pages
- **Impact:** A buyer gets one promise the studio can keep, so the first call starts with trust instead of a correction
- **Skill:** Taste Copywriting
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
- **Skill:** Taste Copywriting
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
- **Skill:** Taste Copywriting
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** Taste Copywriting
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
- **Skill:** Taste Copywriting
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** Taste Copywriting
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** UI UX Pro Max, eng-ui-ux-design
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
- **Skill:** UI UX Pro Max, eng-ui-ux-design
- **Status:** Done
- **Commit:** 27542ff

### R-14 · All · accessibility

**Problem:** Text over gradients: contrast could not be confirmed

- **Found with:** axe (needs review), then calculated
- **Test:** Worst-case contrast for each text color over the brightest glow
- **Before:** 57 elements unconfirmed on Home
- **Fix:** White and gold tokens chosen for contrast; text on gold is always dark ink
- **After:** 0 axe contrast failures at 360 and 1440 px on 7 pages
- **Impact:** Readable on cheap screens and in sunlight, where many visitors are
- **Skill:** UI UX Pro Max, Hallmark
- **Status:** Done
- **Commit:** e276ca0, 23190c2

### R-15 · Contact, all · accessibility

**Problem:** Focus was hard to see on form fields, and closing the mobile menu lost it

- **Found with:** Manual (our build)
- **Test:** Tabbed through the menu, cards and form
- **Before:** Fields had a thin border only; Escape dropped focus to the page
- **Fix:** Same focus ring everywhere; Escape returns to the Menu button
- **After:** Ring visible on every control tested; focus returns to Menu
- **Impact:** Keyboard users can finish the enquiry form
- **Skill:** UI UX Pro Max, eng-ui-ux-design
- **Status:** Done
- **Commit:** 5ab58a1, 4ab58d5, 23190c2

### R-16 · Contact · UI/UX

**Problem:** The assignment form must not pretend to send

- **Found with:** Manual
- **Test:** Submitted it empty and filled in
- **Before:** Not applicable
- **Fix:** Labelled fields, errors beside each field, focus on the first error, clear demo message
- **After:** 3 errors shown when empty; the message says nothing was sent
- **Impact:** Clear errors mean fewer abandoned enquiries
- **Skill:** UI UX Pro Max, Impeccable
- **Status:** Done
- **Commit:** be9f82f

### R-17 · All · performance

**Problem:** Text stays invisible until scrolled into view

- **Found with:** Manual script
- **Test:** Counted elements at opacity near 0 on load
- **Before:** Home 94, Services 199, Pricing 78, Projects 24, About 2
- **Fix:** Text is always in the page. Reveals only hide things still below the screen once the page is ready; with no JavaScript or with reduced motion everything is shown
- **After:** Full Home page readable with JavaScript off (screenshot checked)
- **Impact:** Nobody sees a blank section on a slow phone
- **Skill:** Scrolltide, Review Animations
- **Status:** Done
- **Commit:** 27542ff, 66080ca, 1c91f1f

### R-18 · All · performance

**Problem:** 635 kB background image and about 320 kB of scripts

- **Found with:** Browser network log
- **Test:** Lighthouse 13.9.1, total page weight
- **Before:** About 955 kB for those two
- **Fix:** Drawings in SVG and WebGL written for this site. The only pictures are compressed renders of its own 3D models
- **After:** Phone page weight 349 to 521 KiB, against 11,432 KB (home) and 20,465 KB (projects) on the live site
- **Impact:** Faster first view on mobile data
- **Skill:** eng-performance-optimisation
- **Status:** Done
- **Commit:** 27542ff, 1c91f1f

### R-19 · All · performance

**Problem:** SEO: without JavaScript the pages are an empty shell

- **Found with:** curl
- **Test:** Read the raw HTML
- **Before:** Only the title is present
- **Fix:** Every page is prerendered
- **After:** All 8 projects and all text are in the HTML; tests read the raw HTML
- **Impact:** Search and link previews can read the content
- **Skill:** eng-frontend-engineering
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
- **Skill:** Taste Copywriting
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** UI UX Pro Max, eng-ui-ux-design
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** UI UX Pro Max, Impeccable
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
- **Skill:** UI UX Pro Max, eng-ui-ux-design
- **Status:** Done
- **Commit:** 580f20a, 5fe46ee

### R-26 · All · UI/UX

**Problem:** Dark purple gradients, similar to many other studio sites

- **Found with:** Owner request, brand study
- **Test:** Compared with Oura, Saint Laurent, Mercury and Bugatti brand files
- **Before:** No material or idea carries the site
- **Fix:** White and gold theme: gold is a material used for actions, progress and finished work
- **After:** One palette on every page, 0 contrast failures
- **Impact:** Looks like a studio that charges for craft
- **Skill:** UI UX Pro Max, Hallmark, Design Toolbox
- **Status:** Done
- **Commit:** 23190c2

### R-27 · All · UI/UX

**Problem:** Missing pieces a buyer expects: carousel, tabs, FAQ, contact form on Home, fuller footer (the live site has them, our first build did not)

- **Found with:** Comparison of both sites
- **Test:** Listed the components on each page
- **Before:** 6 components missing in our first build
- **Fix:** Added a project reel, discipline tabs, quotes, Home contact section, FAQ, quick answers panel and full footer
- **After:** All present, all work by keyboard
- **Impact:** More ways to find an answer without leaving
- **Skill:** UI Research, shadcn, Break UI
- **Status:** Done
- **Commit:** 23190c2, f98b0ba

### R-28 · Home · UI/UX

**Problem:** Nothing on the first screen shows that this is a technology studio

- **Found with:** Owner review
- **Test:** Looked at the first screen without reading it
- **Before:** First gold version read as jewellery or clothing
- **Fix:** A gold-plated drone hovers over a black single-board computer, both real 3D that follow the pointer
- **After:** Subject is clear before any text is read
- **Impact:** Visitors know at once what the studio does
- **Skill:** Frontend Design, Canvas Design, Apple Design
- **Status:** Done
- **Commit:** 108f420

### R-29 · Home · UI/UX

**Problem:** The four-week process is a static list

- **Found with:** Manual
- **Test:** Scrolled the section on both sites
- **Before:** 4 text blocks
- **Fix:** A circuit board is built as you scroll: copper, chips, ports, then the drone takes off in week 4
- **After:** Each week has its own visible stage
- **Impact:** The process becomes something a client remembers
- **Skill:** Scrolltide, Choreograph
- **Status:** Done
- **Commit:** f98b0ba, 108f420

### R-30 · Home · UI/UX

**Problem:** Services read as separate items with no link between them

- **Found with:** Owner request
- **Test:** Scrolled the section at 1440 and 390 px
- **Before:** No story
- **Fix:** Silk rope story: idea, design, frontend, backend, database and cloud are strands that wind into one rope
- **After:** 7 steps, each named in words, with buttons to jump to a strand
- **Impact:** Explains why one team for everything is stronger
- **Skill:** Scrolltide, Apple Design, Animation Vocabulary
- **Status:** Done
- **Commit:** 108f420

### R-31 · Home · UI/UX

**Problem:** Nothing shows that the work runs on every device

- **Found with:** Owner request
- **Test:** Looked for device views on the live Home page
- **Before:** None
- **Fix:** Gold desktop, laptop, tablet and phone. Buttons, cards and charts made of gold particles gather on the screens and part around the pointer
- **After:** 60 frames per second on a laptop with built-in graphics
- **Impact:** Shows responsive work instead of claiming it
- **Skill:** Canvas Design, Animate, Animation Performance
- **Status:** Done
- **Commit:** 108f420

### R-32 · All · UI/UX

**Problem:** No response to the pointer beyond color changes

- **Found with:** Owner request
- **Test:** Moved a mouse across each hero
- **Before:** Static
- **Fix:** Gold silk strands follow the cursor, circuit traces light up near it and buttons lean toward it. Off for touch and reduced motion
- **After:** Works with a mouse; the normal cursor always stays visible
- **Impact:** The page feels made, not assembled
- **Skill:** Emil Design Engineering, Interrupt UI
- **Status:** Done
- **Commit:** 7d50964, 108f420

### R-33 · Services · UI/UX

**Problem:** Eight similar cards that are hard to compare

- **Found with:** Manual
- **Test:** Screenshots at 1440 and 390 px
- **Before:** Same shape 8 times
- **Fix:** A marked index beside stacked service blocks, each with its own drawing and a "You get" line, then a method line that draws with scroll
- **After:** Current service is always marked; index becomes a strip on phones
- **Impact:** Buyers find the service they need sooner
- **Skill:** Scrolltide, React Bits, Mobile Native
- **Status:** Done
- **Commit:** e80019d

### R-34 · Projects · UI/UX

**Problem:** Many projects but no search and one way to view them

- **Found with:** Manual
- **Test:** Searched and switched view by keyboard
- **Before:** Filters only
- **Fix:** Search, grid or list view and filters that stay in reach; every scene redrawn
- **After:** All 8 projects still listed without JavaScript
- **Impact:** Finding similar work takes seconds
- **Skill:** shadcn, UI UX Pro Max, Gestures
- **Status:** Done
- **Commit:** bfa1bde

### R-35 · About · UI/UX

**Problem:** The process and the people are described only in text

- **Found with:** Manual
- **Test:** Screenshots at 1440 and 390 px
- **Before:** No pictures of place, process or people
- **Fix:** Drawn studio table, a sprint timeline with the board being built beside it, and an original portrait for each role
- **After:** Every section has its own shape
- **Impact:** Makes a small team feel real before the first call
- **Skill:** Frontend Design, Scrolltide
- **Status:** Done
- **Commit:** 7a4f0f2, 108f420

### R-36 · Pricing · UI/UX

**Problem:** A visitor cannot work out what their project might cost

- **Found with:** Manual
- **Test:** Changed plan and add-ons with the keyboard only
- **Before:** No prices at all
- **Fix:** Scope estimator with a running sample total, plan comparison table, and a gold device on each plan
- **After:** ₹1,80,000 to ₹2,20,000 to ₹2,45,000 as options change, read out to screen readers
- **Impact:** Visitors arrive at the first call with a scope in mind
- **Skill:** UI UX Pro Max, shadcn
- **Status:** Done
- **Commit:** 87a1f97

### R-37 · Contact · UI/UX

**Problem:** Contact details are small links

- **Found with:** Manual
- **Test:** Clicked copy, sent the form empty and filled in
- **Before:** No quick way to copy
- **Fix:** Large rows for WhatsApp, phone and email with copy buttons, and three steps that say what happens next
- **After:** Number copied correctly; focus goes to the first error; 0 requests leave the site
- **Impact:** Less effort between interest and first message
- **Skill:** Mobile Native, Taste Copywriting
- **Status:** Done
- **Commit:** 87a1f97

### R-38 · All · performance

**Problem:** 3D can slow a page down or fail

- **Found with:** Test of our own build
- **Test:** Lighthouse on 7 pages, then a browser with no graphics chip
- **Before:** Home scored 67 with 2,520 ms blocked; 3 frames per second without a graphics chip
- **Fix:** Shaders compile in the background, models are built in small steps and shared, phones show a picture first, and slow machines keep the pictures
- **After:** Phone scores 84 to 99, Home 95 with 130 ms blocked; pictures replace 3D where it would stutter
- **Impact:** Premium effects without losing visitors on ordinary phones
- **Skill:** eng-performance-optimisation, Animation Performance
- **Status:** Done
- **Commit:** 1c91f1f

### R-39 · All · accessibility

**Problem:** Moving scenes can exclude people

- **Found with:** Test of our own build
- **Test:** axe at 360 and 1440 px, 200% text, reduced motion, JavaScript off
- **Before:** The rope section vanished without JavaScript
- **Fix:** Every scene has a still picture and its words in the page; pinned sections open up
- **After:** 0 axe violations, 0 px sideways scroll at 360, 768, 1024 and 1440 px, layout shift 0
- **Impact:** Everyone gets the full story
- **Skill:** Remove Animations, Fix Layout Shift, eng-ui-ux-design
- **Status:** Done
- **Commit:** 1c91f1f

### R-40 · Home, Contact · visual

**Problem:** The first redesign hero used a drone, which said little about the service

- **Found with:** Owner review
- **Test:** Viewed at 768 to 1920 px and on a phone
- **Before:** A drone beside the headline
- **Fix:** An original drawing of someone at a laptop having an idea; the eyes follow the pointer
- **After:** Rests after 5 s; 0 axe violations
- **Impact:** Visitors see people who turn an idea into software
- **Skill:** Animate, Choreograph, Apple Design
- **Status:** Done
- **Commit:** 996e4a3

### R-41 · Home, Contact · visual

**Problem:** The live contact animation loops for ever with no way to stop it

- **Found with:** Owner request, live site
- **Test:** Frames of one loop, the pause button, reduced motion
- **Before:** Looping cartoon, no pause control
- **Fix:** An original looping scene: a studio person with a headset waves from a phone while a greeting types, a call rings, a letter lands and a date is ticked. It has a pause button
- **After:** Pause stops all motion; reduced motion shows the finished picture; Contact scores 97 on a phone
- **Impact:** Contact feels answered by a person, and nobody is forced to watch it move
- **Skill:** Animate, Choreograph, Animation Performance, eng-ui-ux-design
- **Status:** Done
- **Commit:** 85a35c7

### R-42 · All · security

**Problem:** No policy limiting what a page may load, and typed details could reach the address bar with JavaScript off

- **Found with:** Test of our own build
- **Test:** Response headers, script text in the form, form sent with JavaScript off
- **Before:** No protective headers
- **Fix:** Content Security Policy, HSTS, frame, type, referrer and permission headers
- **After:** 0 violations on 7 pages; 0 requests carried form text; guarded by a test
- **Impact:** Visitor details stay private and the site cannot be framed by others
- **Skill:** eng-security-audit
- **Status:** Done
- **Commit:** 04513f8

### R-43 · All · reliability

**Problem:** No page for unexpected errors, no share picture

- **Found with:** Production checklist
- **Test:** Forced a crash; read the page head
- **Before:** Blank framework error
- **Fix:** Error pages with a retry button, share picture and Apple icon that keep the assignment notice
- **After:** Retry recovers and no details leak
- **Impact:** A fault or a shared link still looks cared for
- **Skill:** eng-production-readiness
- **Status:** Done
- **Commit:** 04513f8

### R-44 · All · responsive

**Problem:** Quick answers covered the search tools on landscape phones

- **Found with:** Production checklist
- **Test:** 11 sizes from 320 to 3440 px
- **Before:** Button over the view switch
- **Fix:** The button shrinks to its icon on short screens
- **After:** No sideways scroll at any size
- **Impact:** Search stays easy to reach on a turned phone
- **Skill:** Mobile Native, eng-production-readiness
- **Status:** Done
- **Commit:** 04513f8
