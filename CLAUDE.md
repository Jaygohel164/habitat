# Habitat: PG accommodation website

Website + light business platform for a client who runs PG (paying guest)
accommodation. Planning docs: `docs/kickoff-report.md`.

## Status
Plan approved 2026-11-30. **Phase 1 (foundation) done**; next is Phase 2 (design system review)
and the client content checklist in `docs/kickoff-report.md`.

## Stack and commands
Next.js 16 (App Router, Cache Components, Turbopack) · TypeScript · Tailwind v4 ·
shadcn/ui on **Base UI** (style `sera`; use `render`, not `asChild`) · Storybook 10
(`nextjs-vite`) with addon-mcp / a11y / vitest. Read `AGENTS.md`: Next 16 docs live
in `node_modules/next/dist/docs/`.

- `npm run dev`: app on :3000 · `npm run storybook`: Storybook + MCP on :6006
- `npm run lint` · `npm run typecheck` · `npm run build` · `npm run test:stories`
  (every story is a browser test; a11y violations fail it)
- Content lives in `src/content/site.ts` (client facts are `null` until supplied;
  replaced by Payload CMS in Phase 3). Design tokens: `design-system/habitat/MASTER.md`.

## Ground rules
- Never invent client facts: names, prices, addresses, amenities, rules, photos,
  reviews, ratings, occupancy. Use clearly marked placeholders
  (`data-placeholder` / `TODO(client):`) until the client supplies real content.
- The reference site (blisshomespg.com) is for concepts/IA only. Do not copy its
  visuals, copy text, or photos.
- Explain the reasoning behind any architectural or design decision; ask before big ones.

## Design workflow (project skills in `.claude/skills/`)
1. `ui-ux-pro-max`: design-system queries, UX/a11y rules, Next.js/shadcn stack
   guidance. Persist decisions to `design-system/habitat/MASTER.md`.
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
