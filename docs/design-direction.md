# Dwarkesh PG: design direction proposal (Stage 2, for feedback)

Status: **proposal**. Nothing here is built yet beyond the data model. Pick a direction
(or mix) and I'll turn it into the design system and a homepage prototype.

Visual board (palettes, type, motifs, live motion demos): see the Artifact link in chat.

---

## 1. Why the current draft doesn't meet the brief

The Phase 1 draft was a neutral foundation, not a design. Against your brief it fails on:

| Problem | Where it shows |
|---|---|
| **Generic "tasteful" look** | Stone ground + olive button + serif headline is the default quiet-editorial palette that many AI-made sites converge on. It could be any business, anywhere. |
| **No local identity** | Nothing says Vadodara or Gujarat: no colour, pattern, type or language cue. |
| **No motion** | Fully static: no reveals, transitions or scroll storytelling. |
| **Repetitive rhythm** | Every section is eyebrow → H2 → intro → boxed content. That template feel is exactly what you don't want. |
| **Not photo-led** | Grey photo slots dominate; the layout wasn't designed around real photography. |
| **Single-property** | Built for one PG. Now fixed at the data level (see §6). |

Worth keeping: the honest placeholders, the price-clarity table idea, accessibility and test
setup, the sticky mobile Call / WhatsApp / Visit bar, and the component architecture.

---

## 2. What your screen recording shows (blisshomespg.com gallery, 7.6 s)

I extracted frames at 4 fps and full-resolution stills. Here's what I saw:

1. **Edge-to-edge photo mosaic.** No gutters and no margins. Each row has its own column widths,
   so the columns don't line up between rows (a staggered "justified" grid). Photos are
   cropped to fill (`object-fit: cover`). The last column bleeds off the right edge of the screen.
   Our earlier crawl measured horizontal page scroll on desktop, so that's partly a layout bug.
2. **Hover overlay.** On hover a tile gets a flat turquoise overlay (~85% opacity) with a large
   white "+". It fades in and out over roughly 0.3–0.5 s. Mid-fade, the photo underneath is
   blurred (`backdrop-filter: blur`), visible at 5.75 s and 7.0 s.
3. **Click to lightbox.** The "+" opens a lightbox (their site loads Fancybox/Lightcase).
4. **Heading fill on scroll** (4.0–4.8 s): "Where Comfort Meets Convenience" starts pale grey,
   and the letters turn black left to right as you scroll (GSAP SplitText; their site loads GSAP + SplitText).
5. Supporting: the about block slides in (WOW.js), and floating call/WhatsApp buttons stay fixed bottom-right.

**Can we recreate it?** Yes, all of it, with our stack:

| Effect | How we'd build it | Improvement over theirs |
|---|---|---|
| Staggered mosaic | Flex rows where each photo's `flex-grow` = its aspect ratio (justified layout), or CSS grid with spans | No horizontal overflow; small gutters to stay legible; mobile becomes 2 columns |
| Hover overlay | Pure CSS: `opacity` + `transform` transitions on `:hover` **and** `:focus-visible` | Don't hide the photo under a solid colour. Use a slight zoom (1.03) + a small "expand" chip, keyboard accessible |
| Lightbox | **PhotoSwipe 5** (MIT): zooms from the thumbnail, pinch and swipe on phones, keyboard and screen-reader support | Opens from the exact tile; deep-linkable `#photo-3` |
| Heading fill | **GSAP SplitText + ScrollTrigger** with `scrub` (opacity 0.2 → 1 per word) | Text is fully dark by default for no-JS and reduced-motion users, and finishes filling early so it's never unreadable |

---

## 3. Three directions

All three share: real photography as the hero, warm earthy base, generous type, one main
action per screen, and motion that explains rather than decorates. They differ in the
**cultural reference** each draws from.

### A. "Jaali & lime-wash" (recommended)
**Idea:** the stone lattice screens (jaali) and lime-plastered walls of Gujarat's
old houses and pols. Light filtered through a screen is literally what a good home feels like.
- **Palette:** lime-wash `#F3EEE4` · sandstone `#D8B98A` · terracotta `#A8482B` (action; white text 5.8:1) · indigo `#22325F` (dark bands) · ink `#201C18`
- **Type:** **Rasa** (warm serif with a matching Gujarati script) for headings + **Hind Vadodara** (a Gujarati/Latin sans named after the city) for text
- **Motif:** a geometric jaali lattice, used three ways only: (1) as a **mask that opens to reveal photos**, (2) as a thin divider between bands, (3) faint in the footer. One arched (jharokha) frame for the hero photo; everything else stays rectangular.
- **Signature motion:** hero photo revealed through the lattice opening cell by cell (≈0.9 s, once). Property photos revealed with a clip-path wipe as they enter. Gallery → lightbox zoom.
- **Feels like:** calm, architectural, premium but homely. Ages well.
- **Risk:** jaali is common in Indian hospitality design. It stays sophisticated only if the geometry is our own (drawn, not clip-art) and used sparingly.

### B. "Bandhani dot"
**Idea:** the tie-dye dot grids of Gujarati bandhani textiles, abstracted into a modern
dot system that can animate (dots gather into map pins, counters and dividers).
- **Palette:** chalk `#FBF8F3` · kumkum red `#B1202B` · haldi yellow `#E3A72F` · indigo `#1C2A4D` · ink `#191717`
- **Type:** **Anek Gujarati** (wide, contemporary display) + **Mukta Vaani** (text)
- **Signature motion:** dot grids that resolve into shapes on scroll: the location map, the stats, section breaks.
- **Feels like:** young, bold, very Instagram-native; great for student-heavy audiences.
- **Risk:** louder; red/yellow can tip into "festival" if overused. Harder to keep premium.

### C. "Rogan line"
**Idea:** the single, unbroken fine line of Kutch's rogan art and doorway rangoli, drawn as
thin ink lines that frame photographs and **draw themselves on scroll**.
- **Palette:** paper `#F7F4EE` · ink `#1B1A17` · kesar `#B4531A` (one accent) · stone grey `#5E5A52`
- **Type:** **Noto Serif Gujarati** (headings) + **Hind Vadodara** (text)
- **Signature motion:** SVG line drawing (GSAP DrawSVG) around photos and section titles; very quiet.
- **Feels like:** editorial, gallery-like, understated.
- **Risk:** the quietest option. It may feel too restrained to convert Instagram visitors.

**Recommendation: A.** It best matches "trustworthy local home": it's architectural rather than
decorative, gives a signature photo-reveal motion that features your photography, and stays
premium. B's dot grid could appear once as an accent (e.g. the map) if you like some of its energy.

### Gujarati language touches (any direction)
- A Gujarati wordmark beside the Latin name (proposed **દ્વારકેશ પીજી**, to be confirmed by you)
- One or two warm Gujarati phrases, e.g. a welcome line in the hero. **Every Gujarati string must be checked by a native speaker (you or the owner) before launch.** I won't publish machine-guessed Gujarati.
- Fonts above render Gujarati script correctly, so we can add a full Gujarati version later if wanted.

---

## 4. Motion and technical approach

**Principle:** one animation engine, CSS for the small things, every effect off under
`prefers-reduced-motion`, and nothing that hides content until you scroll.

| Need | Choice | Why |
|---|---|---|
| Scroll reveals, text split, pinned sections, counters, line drawing | **GSAP 3.15** (`ScrollTrigger`, `SplitText`, `Flip`, `DrawSVG`) + `@gsap/react` | Industry standard for scroll storytelling; all plugins are now free under GSAP's standard licence. One engine covers everything |
| Smooth scrolling | **Lenis** (MIT, ~4 KB), desktop only, off for reduced motion | Makes scroll-linked effects feel smooth; integrates with ScrollTrigger. Optional: we A/B it |
| Hover/press micro-interactions | **CSS transitions** | No JS needed |
| Page transitions (property card → property page) | **View Transitions API** (Next 16 supports it) | The card photo morphs into the page hero. Browser-native, zero bundle cost |
| Gallery lightbox | **PhotoSwipe 5** (MIT) | Zoom-from-thumbnail, gestures, accessible |
| Images | `next/image` (AVIF/WebP, responsive sizes) + build-time blur placeholders (sharp) | Photos are the heaviest asset; this keeps pages fast |
| Lottie | **Not now** | Only worth it for a specific illustrated animation; adds ~60 KB |
| Motion (Framer Motion) | **Not added** | Excellent, but overlaps GSAP. Two engines means more weight and inconsistency |

**Performance budget:** < 200 KB JS on the homepage, LCP < 2.5 s on 4G, images lazy-loaded
below the fold. Animations use only `transform`, `opacity` and `clip-path`.

### Maps (decided)
- **City map:** MapLibre GL + **OpenFreeMap** vector tiles (free, no API key, no cookies, no view
  limits; OpenStreetMap data, attribution automatic). Liberty style recoloured to the Direction A
  palette; streets, neighbourhoods, POIs, water and parks all visible. Loaded only when the map
  section nears the screen. A stylised outline map was tried first and rejected by the owner.
- **Pins:** numbered terracotta pins; **clicking a pin opens Google Maps directions** (the app on
  phones); hover/focus previews the PG in the side card. Every list row has a Directions link too.
- **Coordinates:** each location's `geo` comes from its Google Maps link; no pin is shown until then.
- Trade-off: OpenFreeMap has no SLA; tiles can be self-hosted later if needed.

---

## 5. Proposed site structure

```
/                      Home
/locations             All PGs: filter by boys/girls, area, budget; list + map
/locations/[slug]      One PG: photos, rooms & prices, facilities, food & rules, location, reviews, enquire
/gallery               All photos, filter by location and category
/about                 Owner, story, why choose us, real stats
/reviews               Real reviews + Google link (appears once reviews exist)
/contact               Enquire / schedule a visit / WhatsApp / call
/faq   /policies       Answers, house rules, privacy, terms
/visit                 Instagram link-in-bio landing: locations + WhatsApp, built for phone traffic
```
"Facilities" lives on each property page (it differs by location), with a summary on Home.

**Homepage flow (direction A):**
1. **Hero:** full-bleed photo in a jharokha arch, revealed through the lattice; "PG in Vadodara" + who it's for; WhatsApp / Book a visit
2. **Our locations:** a horizontal strip of property "doors" (arched photo, area, boys/girls, from ₹); swipe on phones
3. **Why Dwarkesh:** real stats counted up once + 3 genuine reasons (from the owner)
4. **Photo story:** the justified mosaic with clip-path reveals → PhotoSwipe
5. **A day here:** meal times, housekeeping, quiet hours, as a typographic timeline
6. **Map:** all locations with landmarks and directions
7. **Reviews:** large typographic quotes, Google link (hidden until real reviews exist)
8. **Instagram:** curated posts/reels grid + follow
9. **Enquire:** short form (name, phone, location, sharing, move-in month) + WhatsApp

---

## 6. Architecture for multiple PGs and galleries (done)

- `src/content/model.ts`: types for Business, Property, RoomType, GalleryImage, Amenity, Stat, Testimonial
- `src/content/business.ts`: Dwarkesh PG identity (Vadodara, Gujarat), stats (hidden until real), amenity catalogue, testimonials (empty), FAQs
- `src/content/properties.ts`: one `draft` location template; duplicate per PG
- `src/lib/content.ts`: the only read API pages use (`getProperties`, `getProperty`, `lowestRent`, `galleryByCategory`, `directionsHref`, `contactFor`, `publishedStats`…). In Phase 3 these become CMS queries.
- Photos: `public/properties/<slug>/<category>/…`. Each image carries alt text, category,
  room type, dimensions, blur preview and focal point, so crops never cut off the important part.
- Per-property phone/WhatsApp, so enquiries reach the right manager (the reference site sends every call to one number).

---

## 7. Learning from YouTube and other references

- **Screen recordings work best** (like the one you sent). I extract frames and timing and
  can tell you the technique, library, timing and easing. 10–30 s per effect is ideal; scroll slowly.
- **YouTube links:** I can't watch YouTube video. Send a screen recording of the part you like,
  plus the tutorial title (I can read the page text/description if that host is allowed).
- **Live sites:** send the URL. I can load it in a real browser here, record it frame by frame,
  and read which libraries it uses. Each new site needs its host allowed in this environment's
  network settings; I'll ask when needed.
- For each reference I'll answer your six questions: technique · how it works · fit for us · library · limitations · where it goes.

---

## 8. Plugins, skills and integrations

Already installed and useful for this stage:
- **ui-ux-pro-max**: includes 20 GSAP presets (`--domain gsap`), motion and UX rules
- **Taste Skill**: anti-generic rules, and its "place" guidance (photo-led, no gimmick effects) matches your brief
- **shadcn + Storybook MCP**: building and checking components

Worth adding (I'll verify each before installing):
- **Context7 MCP**: up-to-date docs for GSAP, Next.js 16, PhotoSwipe and Leaflet while coding
- **Figma MCP**: only if you or a designer start working in Figma
- **Google Business Profile**: not a plugin, but the most important trust asset; create or claim it so we can link real reviews

Not recommended now: MagicPath (needs an account, overlaps our flow), Lottie, a second animation library.

---

## 9. Decisions I need from you
1. Direction **A**, **B**, **C**, or a mix (e.g. A with B's dot map)?
2. How much motion: subtle / medium / expressive? (I suggest medium: hero reveal, photo reveals, one text fill, counters)
3. Gujarati: a wordmark only, a few phrases, or a full Gujarati version later?
4. Number of locations, and are they boys, girls or both? (shapes the locations section and filters)
