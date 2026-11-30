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
| Band | `--secondary` / `--muted` | `#E9E1D3` | muted ink 4.8:1 |
| Card | `--card` | `#FBF8F2` | ink 16.0:1 |
| Ink | `--foreground` | `#201C18` | |
| Muted ink | `--muted-foreground` | `#6B5F52` | 5.4:1 on ground |
| Terracotta (action) | `--primary` | `#A8482B` | white 5.8:1 |
| Terracotta pressed | `--primary-active` | `#8E3B22` | white 7.5:1 |
| Sandstone | `--sandstone` / `--accent` | `#D8B98A` | ink 9.1:1 |
| Indigo band | `--indigo`, `.dark` | `#22325F` | lime-wash 10.8:1, sandstone action 7.9:1 |

## Type
- **Rasa** 500 for headings (has a matching Gujarati design); Display clamp(3rem, 7.4vw, 6.5rem), sections clamp(2.4rem, 5vw, 4.25rem); tracking −0.02em; line-height 1.02
- **Hind Vadodara** 400/500/600 for text and UI (Gujarati/Latin, named after the city); 16px minimum
- Sentence case everywhere. Gujarati subset added only once the owner confirms Gujarati copy.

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
