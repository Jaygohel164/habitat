# Dwarkesh PG design system: MASTER (Direction A, v1.0)

Chosen by the owner: **Direction A, "Jaali & lime-wash"**, with expressive ("high-tech") motion.
Live reference: `/design-system` route and Storybook (`npm run storybook`).

## Idea
The stone lattice screens (jaali) and lime-plastered walls of Gujarat's old homes. Light
through a screen is what a good home feels like. Architectural, calm, premium, local.

## Colour (tokens in `src/app/globals.css`)
| Role | Token | Hex | Contrast |
|---|---|---|---|
| Lime-wash ground | `--background` | `#F3EEE4` | ink 14.6:1 |
| Band | `--secondary` / `--muted` | `#E9E1D3` | muted ink 6.6:1 |
| Card | `--card` | `#FBF8F2` | ink 16.0:1 |
| Ink | `--foreground` | `#201C18` | |
| Muted ink | `--muted-foreground` | `#554A3F` (indigo band `#D0C7B7`) | 7.45:1 on ground; body text at 7:1 (Taste Skill) |
| Terracotta (action) | `--primary` | `#A8482B` | white 5.8:1 |
| Terracotta pressed | `--primary-active` | `#8E3B22` | white 7.5:1 |
| Sandstone | `--sandstone` / `--accent` | `#D8B98A` | ink 9.1:1 |
| Indigo band | `--indigo`, `.dark` | `#22325F` | lime-wash 10.8:1, sandstone action 7.9:1 |

## Type
Three roles (all set in `src/lib/fonts.ts`):
- **Display** (`--font-display`, `h1–h3`, `.type-display`): wide geometric capitals. The owner picked
  **Scenesa** (Funtype), which is personal-use only until a commercial licence is bought, and this repo
  is public, so **Unbounded** (SIL OFL) stands in; swapping is one block in `fonts.ts`. Short lines only:
  the wordmark, section titles (≤ ~4 words), PG names, room types, prices, stats. Weight 500 (wordmark 600),
  tracking −0.015em (wordmark −0.03em), line-height 1.02, `font-synthesis: none` (Scenesa has one weight).
  Sizes: sections clamp(2rem, 4.2vw, 3.6rem); PG name in the index clamp(1.75rem, 3.2vw, 2.6rem).
  The wordmarks are sized from their column width (DWARKESH = 7.1em, DWARKESH PG = 9.06em) so they never wrap.
- **Editorial serif** (`--font-heading`, `font-heading`): **Rasa** (has a matching Gujarati design) for the
  tagline (italic 500, after a short rule), lead paragraphs, quotes, FAQ questions, addresses, the phone number.
- **Text** (`--font-sans`): **Hind Vadodara** 400/500/600 for body and UI (Gujarati/Latin, named after the city); 16px minimum.
- Write copy in sentence case; the display face makes it capitals. Gujarati subset added only once the owner confirms Gujarati copy.

### Signature: start and end
- **Hero:** stacked wordmark DWARKESH / PG (PG in terracotta), letters rising out of their masks one by one,
  "PERMANENT / GOODVIBES" (small tracked caps, P and G in terracotta) wipes in beside "PG", then a terracotta
  rule draws and the italic tagline wipes in ("Your comfort zone, away from your hometown."), with the
  values Comfort ◆ Care ◆ Community (lattice diamonds as separators).
- **Footer:** the same wordmark across the full width on indigo (PG in sandstone, "Permanent Goodvibes" under it),
  tagline + values + "Call to book a visit",
  replaying the letter rise when it scrolls in.

- **Closing call (Contact):** "Ready for permanent goodvibes?" over an original line drawing of Vadodara
  (`VadodaraSkyline`: palace front and tower, temple spire with its flag, the city gate, chhatris), in
  sandstone on indigo, drawing itself once with DrawSVG; complete without motion.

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
