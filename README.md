# habitat

A modern, responsive accommodation platform for discovering rooms, exploring amenities, comparing stays, and making enquiries. It's being built for a PG (paying guest) accommodation business.

Live draft: https://dwarkesh-pg-eight.vercel.app (Vercel project `habitat21/dwarkesh-pg`; not indexed by search engines until launch)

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

## Run with Docker

Needs Docker Desktop (or Docker Engine with Compose v2).

```bash
cp .env.example .env          # once
docker compose up --build     # http://localhost:3000
docker compose down           # stop
```

The image is a multi-stage build on `node:22-slim` that runs Next.js standalone
output as a non-root user, with a health check. `NEXT_PUBLIC_*` values from `.env`
are baked in at build time, so rebuild after changing them.

## Docs
- `docs/kickoff-report.md`: plan, stack, design direction, roadmap, open questions
- `design-system/dwarkesh-pg/MASTER.md`: design tokens and rules
- `CLAUDE.md`: working rules for AI-assisted development

Draft status: anything in a dashed box on the site is waiting for real client content.
