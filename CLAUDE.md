# Dwarkesh PG website (repo: habitat)

Website + light business platform for **Dwarkesh PG**, a PG (paying guest) business in
**Vadodara, Gujarat** with multiple locations. The repo name stays `habitat`; the brand is
always "Dwarkesh PG". Planning docs: `docs/kickoff-report.md`, `docs/design-direction.md`,
`docs/content-checklist.md`.

## Status
Phase 1 foundation done. **Stage 2 (design direction) awaiting the owner's choice** of
direction A/B/C in `docs/design-direction.md`. Don't restyle or rebuild pages until chosen.
The v0.1 stone/olive theme is a placeholder, not the brand.

## Stack and commands
Next.js 16 (App Router, Cache Components, Turbopack) · TypeScript · Tailwind v4 ·
shadcn/ui on **Base UI** (style `sera`; use `render`, not `asChild`) · Storybook 10
(`nextjs-vite`) with addon-mcp / a11y / vitest. Read `AGENTS.md`: Next 16 docs live
in `node_modules/next/dist/docs/`.

- `npm run dev`: app on :3000 · `npm run storybook`: Storybook + MCP on :6006
- `npm run lint` · `npm run typecheck` · `npm run build` · `npm run test:stories`
  (every story is a browser test; a11y violations fail it)
- Content: multi-property model in `src/content/model.ts`, `business.ts`, `properties.ts`;
  pages read only through `src/lib/content.ts`. `src/content/site.ts` is a temporary adapter
  for the Phase 1 draft. Client facts are `null` until supplied (CMS in Phase 3).
- Photos: `public/properties/<slug>/<category>/`, each with alt text in the property's `gallery`.
- Gujarati text: never publish machine-guessed Gujarati; the owner confirms every string. Design tokens: `design-system/dwarkesh-pg/MASTER.md`.

## Ground rules
- Never invent client facts: names, prices, addresses, amenities, rules, photos,
  reviews, ratings, occupancy. Use clearly marked placeholders
  (`data-placeholder` / `TODO(client):`) until the client supplies real content.
- The reference site (blisshomespg.com) is for concepts/IA only. Do not copy its
  visuals, copy text, or photos.
- Explain the reasoning behind any architectural or design decision; ask before big ones.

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
