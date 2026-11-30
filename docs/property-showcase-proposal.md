# Proposal: single-page property showcase (5 PGs, expand in place)

Status: **approved and built** (2026-11-30). Flip photo morph deferred; the showcase opens with a height + stagger + cover wipe instead.

## 1. What changes

| Today | After |
|---|---|
| `/locations/[slug]`: a separate page per PG | **Removed.** All 5 PGs live on the homepage |
| Location cards → link to that page | Editorial "Our PGs" overview → **Explore details** expands that PG in place |
| Nav: Locations · Map · Photos · FAQ | Nav: **Home · About · Our PGs · Facilities · Gallery · Reviews · Contact** (all scroll to homepage sections; Reviews appears once real reviews exist) |

The data model, motion system, map, gallery, price table and enquiry form are reused.

## 2. Homepage order

1. **Hero**: who we are, Vadodara, Book a visit / WhatsApp
2. **About Dwarkesh PG**: business intro, owner note (from the owner)
3. **Our PGs**: the 5-property overview + the expanding showcase (§3–4)
4. **Why Dwarkesh PG**: real stats (5 locations today) + genuine reasons
5. **Facilities & services**: what Dwarkesh PG offers in general (each PG lists its own inside its showcase)
6. **Gallery**: highlights across all PGs, each photo labelled with its PG; filter by PG
7. **Reviews**: real ones only (the Google Business listing "Dwarkesh Pg - best pg and hostel" exists; we link its reviews)
8. **Instagram**: curated posts + follow, once the account exists
9. **Find us** map (all 5 pins) + **Contact / enquiry**

## 3. "Our PGs" overview: an editorial index, not cards

```
 DESKTOP                                             PHONE
┌──────────────────────────┬────────────────────┐   ┌──────────────────┐
│                          │ 01  Race Course     │   │ [photo, 4:3]     │
│   BIG PHOTO PANEL        │     Boys · from ₹…  │   │ 01 Race Course   │
│   (arch frame)           │     • highlight     │   │ • highlight  ▸   │
│   crossfades through the │     Explore details │   ├──────────────────┤
│   lattice to whichever   │ 02  Area …          │   │ [photo]          │
│   PG you hover/focus     │ 03  …               │   │ 02 …             │
│                          │ 04  …               │   │ …                │
│                          │ 05  …               │   └──────────────────┘
└──────────────────────────┴────────────────────┘
```
- One large photo with five typographic rows. Hovering or focusing a row swaps the photo with
  the lattice reveal, so it reads like a printed hotel index rather than five identical cards.
- Each row: name/area, 1-line intro, 2–3 highlights, gender, "from ₹", **Explore details**.
- Unfilled PGs show tidy placeholders and "Details coming soon" (button disabled until data exists).

## 4. Expand in place: interaction

```
Explore details (PG 2)
  → URL becomes /#pg-2  (shareable link; browser Back closes it)
  → the PG's photo flies from the index into the showcase header  (GSAP Flip)
  → page glides down to the showcase  (Lenis)
  → showcase opens (height animates), content staggers in
Close details  (or Esc, or Back)
  → showcase collapses, page glides back to PG 2's row, focus returns to its button
Explore details (PG 4) while PG 2 is open
  → PG 2 closes as PG 4 opens: only one at a time
```
- **One component, five data entries:** `<PropertyShowcase property={…} />`.
- **All five showcases are in the HTML** (collapsed, images lazy-loaded), so search engines and
  Ctrl+F see every PG and the page works without JavaScript. Only the open one is visible.
- **Accessibility:** buttons carry `aria-expanded` / `aria-controls`; on open, focus moves to the
  showcase heading; Esc closes; reduced motion means instant open/close and plain jumps.

### Inside a showcase: a mini landing page with its own look
An indigo-framed band (lime-wash content, jaali border), so it clearly reads as "inside PG 2":
- **Sticky sub-nav:** Photos · Rooms · Facilities · Location · Enquire · Close ✕
- **A. Intro:** name, exact address, what makes it special, highlights
- **B. Gallery:** this PG's photos only, asymmetric mosaic → PhotoSwipe lightbox, filter by Rooms / Bathroom / Common / Dining / Building
- **C. Facilities:** only what this PG has (included / extra cost)
- **D. Rooms & prices:** sharing types, occupancy, rent, deposit, beds available
- **E. Location:** full address, its own map (single pin), Google Maps directions, nearby landmarks
- **F. Enquire:** form pre-set to this PG; WhatsApp message names the PG; this PG's own phone
- **G. Other Dwarkesh PGs:** 4 small previews; tapping one switches the showcase

## 5. Data: one entry per PG

Each PG gets its own file so you can send details one PG at a time:
```
src/content/properties/
  pg-1.ts   ← Race Course (address + pin done)
  pg-2.ts … pg-5.ts   ← placeholders
  index.ts  ← the ordered list of five
public/properties/pg-1/{exterior,room,bathroom,common,dining,kitchen,amenity}/…
```
Fields (most already exist in `src/content/model.ts`):
`id, slug, name, shortIntro, fullIntro, special, highlights[], address, geo, googleMapsUrl,
gallery[] (cover = featured), amenities[], roomTypes[] (pricing per type), landmarks[], meals,
houseRules, contact {phone, whatsapp}`.
Missing facts stay `null` and render as placeholders. Photos are typed per PG, so one PG's
photos can never appear in another's gallery.

## 6. Quality fixes from the Taste Skill check (folded into this rebuild)
- Focus rings missing on the logo, nav links and skip link (keyboard users can't see where they are): fix
- Hero lead text loses contrast once the arch opens behind it: fix
- Enquiry form doesn't send yet: Phase 5 (WhatsApp / email), unchanged
- Taste Skill also flags "a fade-in on every section" as generic. When rebuilding, motion is
  concentrated on the moments that matter: hero, index photo swap, showcase open, gallery reveal, map
  fly-in. The repeated rise-on-scroll on lists goes.

## 7. Decisions needed
1. Approve this structure (single page, editorial index + one-at-a-time showcase)?
2. Naming: are the five PGs called "Dwarkesh PG – Race Course", "– Alkapuri", …, or do they have their own names?
3. PG 1 next: boys/girls, room types & prices, facilities, photos.
