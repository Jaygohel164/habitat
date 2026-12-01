# Dwarkesh PG design system: MASTER (theme "Under the banyan", v2.0, 2026-12-01)

Owner asked (2026-12-01) for a complete, simple and subtle new theme. It replaces Direction A
("Jaali & lime-wash": cream, terracotta, indigo, lattice textures). Motion is unchanged.
Live reference: `/design-system` route and Storybook (`npm run storybook`).

## Idea
Vadodara takes its name from the *vad*, the banyan tree. Cool shade, quiet type, one green.
Calm surfaces let the real photographs carry the colour; the arch is the one memorable shape.
One dark moment only: the deep-green ending (Contact + footer).

## Colour (tokens in `src/app/globals.css`)
| Role | Token | Hex | Contrast |
|---|---|---|---|
| Shade white ground | `--background` | `#F5F6F2` | ink 14.6:1 |
| Leaf tint band | `--secondary` / `--muted` | `#E7EDE7` | muted ink 7.3:1 |
| Card | `--card` | `#FFFFFF` | |
| Ink | `--foreground` | `#1C2420` | |
| Muted ink | `--muted-foreground` | `#424E48` (deep band `#C3D0C8`) | 8.1:1 on ground |
| Banyan green (action) | `--primary` | `#2E5E4A` | white 7.5:1 |
| Deep green (ending) | `--deep`, `.dark` | `#183229` | text `#EEF2EE` 12.2:1 |
| Leaf (accent on deep) | `--leaf` | `#B7D3C1` | on deep 8.6:1 |

Section tones: plain ground; `band` = leaf tint (Life at Dwarkesh PG); `deep` = Contact + footer.
No lattice textures on bands; the faint lattice remains only inside empty photo slots and the map frame.

## Type
Three roles (all set in `src/lib/fonts.ts`):
- **Wordmark** (`--font-display`, `.wordmark`): wide capitals for DWARKESH PG only (hero, header,
  footer). The owner picked **Scenesa** (Funtype), personal-use only until a commercial licence is
  bought, and this repo is public, so **Unbounded** (SIL OFL) stands in; swapping is one block in `fonts.ts`.
- **Headings** (`--font-heading`, `h1–h3`, `.type-display`, `font-heading`): **Bricolage Grotesque**,
  sentence case, weight 600, tracking −0.025em. Also the tagline (500), lead paragraphs, FAQ questions,
  addresses and the phone number (400). Sections clamp(2.2rem, 4.6vw, 4rem).
- **Text** (`--font-sans`): **Hind Vadodara** 400/500/600 for body and UI (Gujarati/Latin, named after the city); 16px minimum.
- Write copy in sentence case; only the wordmark is set in capitals. Gujarati subset added only once the owner confirms Gujarati copy.

### Signature: start and end
- **Hero:** stacked wordmark DWARKESH / PG (PG in banyan green), letters rising out of their masks one by one,
  "PERMANENT / GOODVIBES" (small tracked caps, P and G in banyan green) wipes in beside "PG", then a green
  rule draws and the tagline wipes in ("Your comfort zone, away from your hometown."), with the
  values Comfort ◆ Care ◆ Community (lattice diamonds as separators).
- **Footer:** the same wordmark across the full width on deep green (PG in leaf, "Permanent Goodvibes" under it),
  tagline + values + "Call to book a visit",
  replaying the letter rise when it scrolls in.

- **Closing call (Contact):** "Ready for permanent goodvibes?" over an original line drawing of Vadodara
  (`VadodaraSkyline`: palace front and tower, temple spire with its flag, the city gate, chhatris), in
  leaf on deep green, drawing itself once with DrawSVG; complete without motion.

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
