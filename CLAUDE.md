# Dwarkesh PG website (repo: habitat)

Website + light business platform for **Dwarkesh PG**, a PG (paying guest) business in
**Vadodara, Gujarat** with multiple locations. The repo name stays `habitat`; the brand is
always "Dwarkesh PG". Planning docs: `docs/kickoff-report.md`, `docs/design-direction.md`,
`docs/content-checklist.md`.

## Status
Direction A with expressive motion. **Single-page structure (owner-approved):** all 5 PGs live
on the homepage. "Our PGs" = photo cards in a grid; each PG's showcase opens full width right under its
card, one at a time (`PropertyExplorer` + `PropertyShowcase`); no per-PG pages. PG 1 has address, pin and 7 photos;
PGs 2–5 are placeholders. Proposal/spec: `docs/property-showcase-proposal.md`.

## Motion rules
- All animation through `src/lib/gsap.ts` (GSAP + ScrollTrigger + SplitText + DrawSVG) and
  `src/components/motion/*`; smooth scroll is Lenis (`SmoothScroll`). No second animation library.
- Animate only inside `gsap.matchMedia().add(MOTION_OK, …)`; content must be fully visible
  without JS or with reduced motion (animate "from", never hide in CSS). The lattice cover is
  the one exception, gated by `html.motion` + a 3 s CSS fallback.
- Story tests run with `reducedMotion: 'reduce'` so a11y checks see the resting state.

## Stack and commands
Next.js 16 (App Router, Cache Components, Turbopack) · TypeScript · Tailwind v4 ·
shadcn/ui on **Base UI** (style `sera`; use `render`, not `asChild`) · Storybook 10
(`nextjs-vite`) with addon-mcp / a11y / vitest. Read `AGENTS.md`: Next 16 docs live
in `node_modules/next/dist/docs/`.

- `npm run dev`: app on :3000 · `npm run storybook`: Storybook + MCP on :6006
- `npm run lint` · `npm run typecheck` · `npm run build` · `npm run test:stories`
  (every story is a browser test; a11y violations fail it)
- Content: model in `src/content/model.ts`; business in `business.ts`; one file per PG in
  `src/content/properties/pg-N.ts` (empty template in `template.ts`); galleries in
  `src/content/galleries/`. Components read only through `src/lib/content.ts`. Client facts are `null` until supplied (CMS in Phase 3).
- Photos: `node scripts/add-photos.mjs pg-N manifest.json` → `public/properties/pg-N/<category>/`
  + gallery entries (alt text required). Never mix PGs' photos.
- Showcase links: `[data-open-pg="pg-N"]` opens a PG anywhere on the page, `[data-close-pg]` closes;
  `/#pg-N` deep-links. Showcases stay in the HTML (hidden) for SEO and no-JS `:target`.
- Map: `src/components/site/city-map.tsx` (MapLibre GL + OpenFreeMap "liberty", recoloured). Its
  worker is copied to `public/vendor/` by `scripts/copy-maplibre-worker.mjs` (npm pre-hooks).
  A location gets a pin once `geo` is set; pins link to Google Maps directions.
- Gujarati text: never publish machine-guessed Gujarati; the owner confirms every string. Design tokens: `design-system/dwarkesh-pg/MASTER.md`.

## Owner decisions (2026-11-30)
- **Contact is by phone only.** No enquiry forms, email, WhatsApp or anything that needs
  technical upkeep after launch. CTAs are "Call to book a visit" (`CallBlock`, tel: links);
  numbers come from `NEXT_PUBLIC_CONTACT_PHONE` or a PG's own `contact.phone`.
- **Positioning:** comfortable PG living for students and working bachelors, not a hostel
  ("Life at Dwarkesh PG" section, hero copy). **Never call a PG a "home"** (2026-11-30): it reads
  as renting a whole house. Say PG / PGs / locations. Voice: fun and youthful.
  PG = **Permanent Goodvibes** (`nameMeaning`, initials highlighted beside the wordmark); tagline
  "Your comfort zone, away from your hometown."; values Comfort · Care · Community (all in `business.ts`).
- **Page order = menu order (2026-11-30):** Home · Our PGs (dropdown of all PGs; glides to the
  section or opens a PG) · Find us (map) · Life at Dwarkesh PG · (Reviews once real) · FAQ ·
  Contact, then the footer. "Why choose us" is off the page until the owner's new version.
  No About / Gallery / Facilities sections.
- **Naming:** never show "PG 1 / PG 2". A PG shows its owner-given name, else its area
  ("Race Course"), else its label ("Location One", "Location Two", …), with the label as the eyebrow.
- **Theme "Notebook" (2026-12-01, owner's pick):** ruled paper, ballpoint blue `#1F3A93`,
  highlighter `#FFF06A` (heading marks swipe in), taped polaroid photos, blue ending (Contact +
  footer). Wide capitals for the DWARKESH PG wordmark only (`wordmark`); Space Grotesk headings;
  Kalam handwriting for a few notes (`font-hand`); Hind Vadodara for text (`src/lib/fonts.ts`). The owner's Scenesa font is personal-use only:
  never commit it (public repo); Unbounded stands in until a commercial licence is bought.

## Ground rules
- Never invent client facts: names, prices, addresses, amenities, rules, photos,
  reviews, ratings, occupancy. Use clearly marked placeholders
  (`data-placeholder` / `TODO(client):`) until the client supplies real content.
- The reference site (blisshomespg.com) is for concepts/IA only. Do not copy its
  visuals, copy text, or photos.
- Explain the reasoning behind any architectural or design decision; ask before big ones.

## Working guidelines (Karpathy-inspired)
Adopted 2026-11-30 from https://github.com/multica-ai/andrej-karpathy-skills. They bias toward
caution over speed; for trivial changes (a typo, an obvious one-liner) use judgment.

1. **Think before coding.** State assumptions; when a request has more than one reading, say so
   instead of picking silently; push back when a simpler approach exists; when unclear, name what
   is unclear and ask.
2. **Simplicity first.** The minimum code that solves the problem: no features, abstractions,
   configurability or error handling that wasn't asked for or can't happen. If 200 lines could be
   50, rewrite it.
3. **Surgical changes.** Touch only what the request needs: don't "improve" adjacent code,
   comments or formatting; match the existing style; mention unrelated dead code, don't delete it.
   Remove only the imports/variables/functions your own change made unused. Every changed line
   should trace to the request.
4. **Goal-driven execution.** Turn tasks into checks (a bug → a story/test that reproduces it,
   then make it pass; a refactor → tests green before and after). For multi-step work, state a
   short plan with a check per step: here that is `lint`, `typecheck`, `test:stories`, `build`,
   and a Playwright look at 1440 and 390.

## Design workflow (project skills in `.claude/skills/`)
1. `ui-ux-pro-max`: design-system queries, UX/a11y rules, Next.js/shadcn stack
   guidance. Persist decisions to `design-system/dwarkesh-pg/MASTER.md`.
2. `design-taste-frontend` (Taste Skill): anti-generic rules. Our kind is
   **place** (people come to it): photo-led, flat colour, no shader effects.
   Its Stop hook runs a finish gate only once a build is armed.
3. `shadcn`: component rules (semantic tokens, `FieldGroup`/`Field` forms,
   `gap-*` not `space-*`, full Card composition). Add components with the CLI.
4. `extract-design-system`: pull tokens from a URL, **only** the client's own
   existing brand/site (or for study), never to clone the reference site.
   Skip its `playwright install` step: Chromium is pre-installed.
5. `magicpath`: optional; needs a MagicPath account and network access to magicpath.ai.

MCP servers (`.mcp.json`): `shadcn` (registry search/view/add) and `storybook`
(`http://localhost:6006/mcp`; only up while `npm run storybook` runs). With Storybook
running, call its `docs-list` before building UI, and `test-run` after changes.

## Restoring skills
The Taste Skill (~40 MB) is git-ignored and pinned in `skills-lock.json`. Restore with:
`npx skills experimental_install -a claude-code`

## Env
`.env.example` is the committed template; `.env` is local and git-ignored.
