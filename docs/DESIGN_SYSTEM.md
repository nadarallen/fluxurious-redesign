# Design system: white and gold

Direction: a white gallery with gold as a material. Gold marks the thing that matters (the primary action, the finished work, the line that shows progress). Everything else is white, warm ink and thin rules. No purple, no dark sections, no cream-coloured page.

One idea carries the site: **from bare board to takeoff in four weeks**. A sprint is drawn as gold-plated hardware being built, so the site reads as technology and not as jewellery.

## Sources

| Source | What it decided |
|---|---|
| UI UX Pro Max | Luxury palette (warm ink, white, deep gold), contrast and touch rules |
| Scrolltide AI Studio | Scroll engine, pinned stage, drawn line, sideways reel, reveals, checks down the whole scroll |
| React Bits | Ideas for the spotlight card and the stacking cards, rebuilt here without packages |
| Emil Kowalski's skills | Press feedback, easing, durations, choreography, interruptible motion |
| Impeccable, Taste, Frontend Design, Hallmark | No labels above headings, no arrows on links, no invented numbers, varied section shapes |
| Brand references: Oura, Saint Laurent, Mercury | Gold on a light page, thin rules in place of boxes, light confident type |
| Mobile Native, Fix Layout Shift, Break UI | 16px inputs, tap behaviour, reserved space, worst-case text |

## Color tokens

| Token | Value | Use | Contrast |
|---|---|---|---|
| `canvas` | #ffffff | page | |
| `paper` | #faf8f3 | quiet alternate sections, inputs | |
| `tint` | #f3ecd9 | selected and hover surfaces | |
| `line` | #e8e0cd | decorative rules | not used for meaning |
| `line-strong` | #8f7440 | control borders | over 4:1 on white |
| `ink` | #17130b | headings, key text | 18.5:1 |
| `muted` | #5c5546 | body text | 7.4:1 on white, 6.3:1 on tint |
| `gold` | #7a5710 | gold text, links, icons, focus ring, notice bar | 6.6:1 on white |
| `gold-mid` | #c9a047 | drawn lines, shapes, never text | |
| `gold-light` | #f4e6b8 | highlights inside foil | |
| `danger` | #b3261e | errors | 6.5:1 |

`--foil`: `linear-gradient(105deg, #b98d35 0%, #e3c676 28%, #f4e6b8 46%, #d9b75f 64%, #b98d35 100%)`. Text on foil is always `ink` (at least 6:1). Foil appears on the primary button, progress lines and one closing band per page. Never on body text or headings.

## Type: Syne for display, Plus Jakarta Sans for text

| Class | Size | Weight |
|---|---|---|
| `type-hero` | clamp(2.5rem, 6.2vw, 5rem), line-height 1.02, -0.035em | 600 |
| `type-title` | clamp(2rem, 4.4vw, 3.5rem), 1.06, -0.03em | 600 |
| `type-card` | clamp(1.25rem, 1.8vw, 1.5rem), 1.25, -0.01em | 600 |
| `type-figure` | clamp(2.25rem, 4vw, 3.25rem), body font, tabular numbers | 500 |
| `type-lead` | clamp(1.0625rem, 1.5vw, 1.25rem), 1.6 | 400 |
| `type-label` | 0.875rem | 600 |

Body 1rem at 1.65. Sentence case everywhere. Measure stops at 62ch. Nothing smaller than 14px, except the 13px notice bar on phones.

## Space and shape

Container 76rem. Sections 72px on phones, 128px on desktop. Buttons are pills, 48px high. Cards are 24px, controls 12px. Shadows are warm and soft: `0 1px 2px rgb(60 42 8 / .05), 0 24px 48px -24px rgb(60 42 8 / .18)`. Not every group is a card: use thin rules, columns and open space, and vary the shape from one section to the next.

## Motion

- `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`; `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`.
- Press 140ms, hover 200ms, panels 250ms, reveals 700ms with 70ms between siblings.
- Only `transform`, `opacity` and SVG `stroke-dashoffset` move.
- Scroll-driven motion is a function of scroll progress, written straight to the element, never through React state, and never with a CSS transition on the same property.
- **Content is never hidden from people without JavaScript.** Reveals only hide elements that are still below the screen after the page is ready.
- `prefers-reduced-motion`: pinned stages become ordinary sections in their finished state; reveals and smooth scrolling are off; colors still change.

## Shared pieces

| Piece | File | Notes |
|---|---|---|
| Scroll hook `useStage(ref, render)` | `src/lib/scroll.ts` | One rAF loop, runs only while a stage is on screen |
| `Reveals` | `src/components/Reveals.tsx` | Watches `[data-reveal]`; `--i` sets the stagger |
| `Icon` | `src/components/Icon.tsx` | One 24px stroke set, 1.5 weight |
| `Accordion` | `src/components/Accordion.tsx` | Native `details`, animated height where supported |
| `Tabs` | `src/components/Tabs.tsx` | Arrow keys, Home, End, `aria-selected`, sliding gold marker |
| `Spotlight` | `src/components/Spotlight.tsx` | Soft gold light follows the pointer; nothing on touch |
| `QuickAnswers` | `src/components/QuickAnswers.tsx` | Floating "Quick answers" panel with preset questions |
| Button, Section, PageHero, CtaBand, Chip, Card | `src/components/ui.tsx` | |

## Rules that never change

The notice bar with "Assignment redesign by Allen, not the official Fluxurious Tech site" stays visible on every page. The form sends nothing and says so. Samples and placeholders are labelled. No images or logos from the live site: the only picture files are renders of our own 3D models.

## 3D

Everything is raw WebGL2 with no package, lit by one shared studio (`three-d/studio.ts`).

| Piece | File | Where |
|---|---|---|
| Drone and circuit board | `three-d/hardware/Hardware3D` | Home sprint stage, About timeline, Services hero (board) |
| Four gold devices with a particle interface | `three-d/devices/Devices3D` | Home, "One design, every screen" |
| Silk rope | `three-d/rope/SilkRope3D` | Home story |
| Tilting scenes | CSS 3D transforms, at most 7 degrees | Projects cards, case study scene, pricing plans (3 degrees) |

Drawn scenes (SVG and CSS, original artwork):

| Piece | File | Where |
|---|---|---|
| Idea at a laptop | `idea/IdeaScene` | Home hero. Rests 5 seconds after the last scroll or pointer move |
| Support person in a phone | `support/SupportScene` | Contact hero, Home contact section. A 9 second loop with a pause button |

- Any motion that runs longer than 5 seconds needs a pause button.
- The board means something: week 1 draws its copper, week 2 adds chips, week 3 adds ports, and in week 4 the drone takes off.
- Always give a scene a height through `className`. `progressRef` runs from 0 to 1; without it the finished object is shown.
- Scenes draw only near the screen and only while something changes. Shaders compile in the background and models are built in small steps.
- On phones the picture stands first, and 3D starts at the first touch or scroll, or 2.5 seconds after load.
- Without a graphics chip, or if frames get slow, the pictures in `public/stills` are used and follow the scroll. They are renders of these same models. No picture comes from the studio's site.
- Tilt follows fine pointers only. Touch and keyboard focus never move a card.

## Cursor and ambient effects

The idea is light moving over gold. Every effect is a version of that, so the site feels like one material and not a set of tricks.

| Effect | What it does | Where |
|---|---|---|
| Cursor light | A soft gold glow trails the pointer, and a thin gold ring follows it. The ring opens around links and buttons and shows a word ("View", "Drag") where that helps | Every page |
| Cursor silk | Fine gold silk strands flow out behind the pointer. They fan apart on fast moves, catch the light, and draw back in when the pointer stops | Every page, fainter over text and forms |
| Magnetic buttons | Gold and outlined buttons lean up to 6px toward the pointer, and the foil highlight slides to where the pointer is | Every page |
| Circuit field | Gold circuit traces. Signals run along them, and the copper lights up near the pointer | Behind each page's hero and the footer call to action |
| Headline rise | Words rise into place one after another from behind a clean edge, once per page load | Each page's h1 |
| Scroll thread | A thin foil line under the header shows how far down the page you are | Every page |
| Page change | The new page fades up while a foil line crosses the top | Between pages |

Rules:
- The normal cursor always stays visible. The ring is decoration, never the only pointer.
- Cursor effects run on a mouse or trackpad only. Touch gets the circuit field, the headline rise and the scroll thread.
- Nothing moves for ever. Signals run for up to 5 seconds, then rest until the pointer or the page moves.
- One shared animation loop, which stops when nothing is changing. Only transform and opacity move, except inside a canvas.
- Reduced motion turns all of it off, and shows the circuits as a still drawing.
- Text is in the HTML and readable without JavaScript. Effects never catch clicks and are hidden from screen readers.
- Circuits stay faint enough behind text that contrast is still at least 4.5:1.

## Page structure

Layers, from back to front: circuits, page content, cursor light, quick answers, header, cursor ring. Each page opens with `HeroShell`, which holds the circuits and the h1 as `RiseText`. Below it, sections alternate between white and paper, and each page has one main scroll moment:

| Page | Main moment |
|---|---|
| Home | The silk rope: every discipline is a strand, and scrolling winds them into one. The board and drone follow as the week-by-week view, then the four devices |
| About | The gold line drawing through four weeks, the board built beside it |
| Projects | Scenes that lean toward the pointer |
| Case study | The scene standing up, then the drawn timeline |
| Services | Service cards stacking |
| Pricing | The estimator total |
| Contact | The support scene in the hero; the form then gets full attention |

## The silk rope story

Home tells one story: a product is a rope, and each discipline is a strand of it. One strand alone is thin. Wound together they hold weight.

| Scroll | What you see | Words on screen |
|---|---|---|
| 0.00 to 0.12 | One loose gold thread drifts in | It starts with one thread: your idea. |
| 0.12 to 0.26 | A pale champagne strand joins and starts to wind | Design. How it looks, reads and feels. |
| 0.26 to 0.40 | A bright foil strand | Frontend. Every screen people touch. |
| 0.40 to 0.54 | A deep gold strand | Backend. The rules that make it work. |
| 0.54 to 0.68 | A dark bronze strand, the core the others wrap | Database. Everything it has to remember. |
| 0.68 to 0.80 | A white silk strand | Cloud. Where it runs, day and night. |
| 0.80 to 1.00 | The strands pull tight into one rope, light runs along it, the camera draws back | One rope. One team. Four weeks. |

- Strands differ in weave as well as color, and each is named in words, so color is never the only clue.
- The same thread links the site: it leaves the cursor as silk, becomes the rope on Home, and is the line that draws through the timelines.
- Reduced motion and no JavaScript: the finished rope as a still, with all the words as a normal list.
