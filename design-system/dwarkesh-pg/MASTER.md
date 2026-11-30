# Dwarkesh PG design system: MASTER (v0.1, draft for review)

Global source of truth. Page-specific overrides go in `pages/<page>.md`.
Live reference: `/design-system` route and Storybook (`npm run storybook`).

## Direction
**Calm, lived-in, honest.** A well-run home that a parent trusts and a resident
is glad to live in. Not a hotel brochure, not a SaaS template.
Taste Skill kind: **place** (people come to it). That means photo-led pages,
flat colour, and no shader, gradient or 3D effects.

### How it was decided
| Source | Suggested | Decision |
|---|---|---|
| ui-ux-pro-max `--design-system "student co-living rental accommodation"` | Swiss minimal; trust blue `#2563EB` + orange CTA; Outfit / Work Sans | Rejected palette as generic; kept minimal structure and the checklist |
| ui-ux-pro-max `--domain product` | Real estate / hospitality: hero-centric + social proof | Adopted section logic |
| Taste Skill `start.mjs deal --page place --trade hotel` | Palette *three-stones*; type Vollkorn / Work Sans | **Adopted** |
| shadcn `init --base base --preset sera` | Editorial serif geometry | Adopted, then de-capitalised (sentence case) and 44px controls |

Client brand colours or a logo, once supplied, override the palette (Taste `start.mjs brand`).

## Colour tokens (`src/app/globals.css`)
| Role | Token | Hex | Contrast |
|---|---|---|---|
| Ground | `--background` | `#eeecea` | ink 10.9:1 |
| Surface / muted | `--secondary`, `--muted` | `#e4e1dd` | muted ink 4.9:1 |
| Card | `--card` | `#f7f6f4` | ink 11.9:1 |
| Ink | `--foreground` | `#333231` | |
| Muted ink | `--muted-foreground` | `#625f5b` | 5.4:1 on ground |
| Action (olive) | `--primary` | `#5c6b54` | white 5.7:1 |
| Action pressed | `--primary-active` | `#4a5744` | white 7.7:1 |
| Line | `--border` | `#d6d2cc` | |
| Inverse band (footer) | `.dark` | ground `#333231`, ink `#eeecea` | 10.9:1 |

Components use semantic classes only (`bg-primary`, `text-muted-foreground`). No raw hex in components.

## Type
- Headings: **Vollkorn** 400, tracking −0.015em, `text-wrap: balance`
- Body / UI: **Work Sans** 400; 500 for labels and buttons; 16px minimum body
- Scale: h1 48–72px · h2 36–48px · h3 24–30px · lead 18px · body 16px · small 14px
- Sentence case everywhere (buttons, labels, nav)

## Shape, space, motion
- Radius `0.25rem`: near-square corners
- Container `max-w-6xl`, gutters 16 / 24 / 32px; sections `py-20 md:py-28`
- Touch targets ≥ 44px (buttons `h-11`, inputs `h-11`, mobile bar 56px)
- Motion: hover colour/translate ≤ 200ms; respects `prefers-reduced-motion`; no carousels, auto-tabs, parallax

## Content rules
- One idea per section, one main action per screen ("Book a visit")
- Real photographs of the property only; `PhotoSlot` reserves the frame until the shoot
- Nothing about the client is invented: gaps render as dashed `Placeholder`
- No captions under photos; addresses as street + area

## Components (Storybook: `Site/*`, `UI/*`, `Pages/*`)
`Section`, `PriceTable`, `IncludedList`, `WalkTo`, `FaqList`, `EnquiryForm`,
`SiteHeader` (+ mobile Sheet menu), `SiteFooter` (inverse band), `MobileActionBar`,
`Placeholder`, `PhotoSlot`, plus shadcn/ui (Base UI) primitives in `src/components/ui`.

## Pre-delivery checklist
- [ ] Contrast ≥ 4.5:1 text, visible focus on every control
- [ ] 375 / 768 / 1024 / 1440 with no horizontal scroll
- [ ] Story + interaction test for every new component; a11y test passes (`npm run test:stories`)
- [ ] No emoji icons (Lucide only), no raw colours, no `space-*` utilities
- [ ] Taste Skill finish gate on each finished page (Phase 4)
