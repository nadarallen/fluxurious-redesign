# Design system

Direction: dark navy/purple, calm and precise. The page earns trust with specifics (what was built, when, what you own), not with effects.

Sources: the live site's look; UI UX Pro Max (`trust-authority-conversion` page pattern plus its UX rules for filters, empty states, hover, line length and reduced motion). Its first palette and style match (light pink, brutalist, Inter/Playfair) was rejected because the brief asks for the dark navy/purple theme.

## Color tokens (contrast on `ink` / on `panel`)
| Token | Value | Use | Contrast |
|---|---|---|---|
| `ink` | #0a0a1b | page background | - |
| `panel` | #171726 | cards, inputs | - |
| `line` | #2d2d42 | decorative borders | not used for meaning |
| `line-strong` | #7c7a99 | input and control borders | at least 3:1 |
| `text` | #ffffff | headings, key text | over 17:1 |
| `muted` | #b9b7cc | body text | over 8:1 |
| `brand-soft` | #d8b4fe | links, accents, focus ring | over 9:1 |
| `brand` | #a855f7 | decoration only, never under white text | - |
| `brand-deep` / `brand-hover` | #7e22ce / #6b21a8 | primary button, white text | over 6:1 |

One accent. Color never carries meaning alone: the selected filter also shows a check mark.

## Type (Syne display, Plus Jakarta Sans body)
| Class | Size | Use |
|---|---|---|
| `type-hero` | clamp(2.25rem, 6vw, 3.75rem), line-height 1.08 | h1 |
| `type-title` | clamp(1.75rem, 4vw, 2.5rem), 1.15 | h2 |
| `type-card` | 1.25rem, 1.3 | h3 |
| `type-figure` | clamp(1.75rem, 3vw, 2.25rem), 1.15, body font | stats and prices |
| `type-lead` | clamp(1.0625rem, 1.6vw, 1.25rem), 1.6 | intros |
| body | 1rem, 1.65 | text |
| `type-label` | 0.875rem, 600 | labels, chips |

Headings use `text-wrap: balance`. Text blocks stop at 65ch. Nothing is smaller than 14px.

## Space and shape
4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96. Section padding 48px mobile, 64px desktop. Card padding 24px. Container 72rem with 16px (mobile) or 24px gutters. Radius: 16px cards, 12px controls, full for chips.

## Components
Section, PageHero, ButtonLink, Card, Chip, StatCard, ProjectCard, ProjectVisual, SprintTimeline, CtaBand, Breadcrumbs.

- **Buttons:** one primary per section; the label says what happens. 44px minimum height.
- **Clickable cards:** the title link covers the card. Hover: border turns `brand-soft`, card lifts 2px, arrow moves 4px. Focus shows the same ring as everywhere else.
- **Filters:** wrap, never scroll sideways; show counts; keep the choice in the URL; announce the result count.
- **Empty state:** says why it is empty and offers one action.

## Motion
150ms for hover, 200ms for cards after a filter change. Only `transform` and `opacity`. Nothing is hidden until scroll. Under `prefers-reduced-motion`, all of it is off.

## Breakpoints
Designed at 360px first; checked at 360, 768, 1024 and 1440.
