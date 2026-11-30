# habitat

A modern, responsive accommodation platform for discovering rooms, exploring amenities, comparing stays, and making enquiries. It's being built for a PG (paying guest) accommodation business.

## Run it

```bash
cp .env.example .env      # fill in values; .env is git-ignored
npm install
npm run dev               # http://localhost:3000
npm run storybook         # http://localhost:6006 (component workshop + MCP at /mcp)
```

| Script | What it does |
|---|---|
| `npm run build` | Production build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript |
| `npm run test:stories` | Every Storybook story as a browser test, including a11y checks |

## Docs
- `docs/kickoff-report.md`: plan, stack, design direction, roadmap, open questions
- `design-system/habitat/MASTER.md`: design tokens and rules
- `CLAUDE.md`: working rules for AI-assisted development

Draft status: anything in a dashed box on the site is waiting for real client content.
