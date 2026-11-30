# Habitat: PG accommodation website

Website + light business platform for a client who runs PG (paying guest)
accommodation. Planning docs: `docs/kickoff-report.md`.

## Status
Phase 0 (discovery and planning). **No implementation until the owner approves the plan.**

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

MCP servers: `.mcp.json` registers `shadcn` (registry search/view/add). Storybook's
`@storybook/addon-mcp` gets added in Phase 1 (endpoint `http://localhost:6006/mcp`).

## Restoring skills
The Taste Skill (~40 MB) is git-ignored and pinned in `skills-lock.json`. Restore with:
`npx skills experimental_install -a claude-code`

## Env
`.env.example` is the committed template; `.env` is local and git-ignored.
