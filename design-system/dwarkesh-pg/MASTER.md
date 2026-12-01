# Dwarkesh PG design system: MASTER (theme "Notebook", v3.0, 2026-12-01)

Owner picked "Notebook" (2026-12-01) from four mock-ups (kite festival, marigold, notebook,
night lights). It replaces "Under the banyan" (v2) and Direction A (v1).
Live reference: `/design-system` route and Storybook (`npm run storybook`).

## Idea
A student's ruled notebook: the people this is for are students and working bachelors.
Paper with faint blue rules, ballpoint-blue ink, highlighter marks, real room photos taped in
like polaroids, a few handwritten notes. One blue ending (Contact + footer).

## Colour (tokens in `src/app/globals.css`)
| Role | Token | Hex | Contrast |
|---|---|---|---|
| Notebook paper | `--background` | `#FBFBF7` (+ rules `--rule` `#DFE6F5` every 32px) | ink 14.2:1 |
| Highlighter band | `--secondary` | `#FFF3A3` | ink 13.1:1, muted 8.9:1 |
| Pale blue fill | `--muted` | `#EEF1F9` | empty photo / map frames |
| Card | `--card` | `#FFFFFF` | |
| Ink | `--foreground` | `#1A2550` | |
| Muted ink | `--muted-foreground` | `#36406A` (blue band `#DBE3FA`) | 9.7:1 on paper |
| Ballpoint blue (action) | `--primary`, `--deep` | `#1F3A93` | white 10.1:1 |
| Highlight | `--highlight` | `#FFF06A` | heading marks, tape; on blue 8.6:1 |
| Margin red | `--margin` | `#E05D5D` | decoration only (hero margin line, desktop) |

Section tones: plain paper (rules show); `band` = highlighter (Life at Dwarkesh PG); `deep` = Contact + footer.

## Type
Four roles (all set in `src/lib/fonts.ts`):
- **Wordmark** (`--font-display`, `.wordmark`): wide capitals for DWARKESH PG only. Scenesa (owner's pick)
  is personal-use only and the repo is public, so **Unbounded** (SIL OFL) stands in.
- **Headings** (`--font-heading`, `h1–h3`, `.type-display`): **Space Grotesk**, sentence case, 700,
  tracking −0.03em. Also lead paragraphs and FAQ questions. Sections clamp(2.2rem, 4.6vw, 4rem).
- **Hand** (`--font-hand`, `font-hand`): **Kalam** 700, for a few notes only: the tagline, polaroid
  labels, "Photos coming soon", the phone number. Never for body text.
- **Text** (`--font-sans`): **Hind Vadodara** 400/500/600 (Gujarati/Latin, named after the city); 16px minimum.

### Signature motion
- **Highlighter swipe:** every section heading gets a highlighter mark (`.highlight`) that swipes
  across once as it arrives (`HighlightHeading`); on the blue ending it is a thin underline.
- **Polaroids:** hero photos drop onto the page on load and drift apart while scrolling; the Life
  strip of four polaroids slides sideways with the scroll; a polaroid straightens and lifts on hover.
- **Hover/tap:** PG cards lift 2px with a shadow and their photo zooms 1.03; buttons press 1px.

### Layout
- **Hero:** DWARKESH PG across the page (two lines on phones), handwritten tagline, values, intro,
  two taped polaroids (labels from real facts: PG name, room type). Phones: name, tagline, photos, rest.
- **Our PGs:** photo cards in a grid (1/2/3 columns); details open full-width right under the card,
  one at a time; coming-soon cards are dashed with a handwritten note (no empty photo on phones).
- **Life at Dwarkesh PG:** lead line, polaroid strip (Living room, Common area, Bedroom, Kitchen),
  checklist + "Who it's for" paper cards.
- **Contact:** "Ready for permanent goodvibes?" with the phone number in handwriting, over the
  original Vadodara skyline line drawing (`VadodaraSkyline`, white on blue, draws itself once).
- **Footer:** DWARKESH PG across the full width (PG in highlighter yellow, "Permanent Goodvibes"
  under it), handwritten tagline, values, call button; letters rise as it scrolls in; the blurred
  dome photo behind it (licence to confirm, see the checklist).

### Rooms and facilities
- **Room cards** (`RoomCards`): one card per sharing type; rent large in the display face, deposit,
  what the room has as tags, availability badge, and its own call button ("Call to join the waitlist"
  when full). Nothing shows until the owner gives it.
- **Facilities** are grouped "In your room" / "Shared at the PG" (`scope` on each catalogue amenity).

### Words
Never "home(s)" for what we offer: visitors read it as renting a whole house. Say "PG", "PGs" or
"locations"; unnamed PGs are "Location One", "Location Two"… (`LOCATION_WORD` in `properties/template.ts`).

## Motif (use sparingly)
- **Lattice:** our own two-diamond geometry. (1) `LatticeReveal` covering a photo that opens in a diagonal wave, (2) `JaaliDivider` that draws itself next to section eyebrows, (3) `.jaali-texture` in the footer, dark bands and photo slots.
- **Arch (jharokha):** `ArchFrame` / `.arch`, for lead photos only (hero, location cards, location page cover).
- No other ornaments: no rangoli, no paisley, no clip-art.

## Motion (GSAP + Lenis; all off under reduced motion)
| Moment | Where | What |
|---|---|---|
| Lattice reveal | hero, location cards, cover | cells turn + shrink diagonally, 0.75 s, once |
| Hero opening | home hero, desktop | pinned; the arch window opens to full-bleed while the headline steps aside and "Every room photographed. Every price listed." rises |
| Headline rise | h1 | lines rise out of a mask (SplitText) |
| Heading fill | section h2 | words fill 18% → 100% opacity on scroll, finished by mid-screen |
| Photo wipe | gallery rows, map | clip-path opens upward while the image settles from 1.18× |
| Reveal | lists, cards, tables | 36px rise + fade, staggered |
| Count-up | stats | real numbers only |
| Header | global | progress line; hides on scroll down, returns on scroll up |
| Gallery | desktop | "View" chip follows the cursor; PhotoSwipe zooms out of the tile |
| City map | home "Find us" | MapLibre flies from a tilted overview of Vadodara down to the pins; pins open Google Maps directions |

Easing: `power3.out` default, `expo` for reveals. Only `transform`, `opacity`, `clip-path` animate.

## Layout
- Container `max-w-6xl`; sections `py-24 md:py-36`; alternate plain / band / indigo
- Section header: eyebrow (divider + label), heading on 8/12 columns, intro on 4/12 aligned to the bottom
- Hairline borders over boxes; radius 0.25rem; touch targets ≥ 44px; sticky phone bar

## Content rules
Never invent owner facts. Unknowns render as dashed `Placeholder`s, stats hide until real,
reviews section hides until real reviews exist, Gujarati text only after the owner confirms it.
