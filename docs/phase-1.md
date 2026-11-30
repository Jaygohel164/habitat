# Phase 1: foundation (done 2026-11-30)

## Built
- Next.js 16.4 app (App Router, Cache Components, Turbopack), TypeScript, Tailwind v4
- shadcn/ui on Base UI, style `sera`, re-themed to the v0.1 tokens (`design-system/dwarkesh-pg/MASTER.md`)
- Draft homepage (`/`): hero → rooms & prices → what's included → the place → location → FAQ → book a visit
- `/design-system` page: colours with contrast ratios, type scale, actions, badges, price table, photo slots
- Site chrome: sticky header + mobile sheet menu, inverse footer, phone bottom bar (Call · WhatsApp · Book a visit)
- Enquiry form: client-side validation, focus management, confirmation. **Nothing is sent yet** (Phase 5)
- Storybook 10 (`nextjs-vite`) + `@storybook/addon-mcp` + a11y + vitest; 27 story tests passing, a11y set to fail on violations
- `.mcp.json`: shadcn + Storybook MCP servers

## Placeholders (dashed boxes)
Every client fact is `null` in `src/content/site.ts`: area/city, audience, prices, deposits,
availability, amenities (included/extra), nearby places, FAQ answers, contact details, photos.
Contact numbers come from `.env` (`NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, …).

## Verified
`npm run lint` ✓ · `npm run typecheck` ✓ · `npm run build` ✓ (all routes static) ·
`npm run test:stories` 27/27 ✓ · Playwright at 1440px and iPhone 13: no console errors, no horizontal overflow.
Screenshots: `docs/screenshots/`.

## Not done yet
Vercel deployment (needs account/token) · reference-site analysis write-up · CMS, email, maps (later phases).
