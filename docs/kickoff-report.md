# Dwarkesh PG (repo: habitat): kickoff report (Phase 0)

Date: 2026-11-30 · Status: **approved**; Phase 1 complete (see `docs/phase-1.md`).

---

## 1. Environment report

| Resource | Result | Where | Verified by |
|---|---|---|---|
| UI UX Pro Max (`nextlevelbuilder/ui-ux-pro-max-skill`) | Installed | `.claude/skills/ui-ux-pro-max` (committed) | Ran `search.py --design-system` and domain searches successfully |
| Taste Skill (`Leonxlnx/taste-skill`, skill `design-taste-frontend` v2.5.1) | Installed | `.claude/skills/design-taste-frontend` (git-ignored, ~40 MB; pinned in `skills-lock.json`) | Ran `start.mjs deal`; deleted the copy and restored it from the lockfile |
| shadcn/ui skill (`shadcn-ui/ui/skills/shadcn`) | Installed | `.claude/skills/shadcn` (committed) | SKILL.md and rules present |
| shadcn MCP server | Configured | `.mcp.json` → `npx shadcn@latest mcp` | Server initialized over stdio and listed 7 tools |
| Extract Design System | Installed (best-match source) | `.claude/skills/extract-design-system` | usefulai.com is blocked, so I could not confirm that page lists this exact repo. `arvindrk/extract-design-system` (350★) is the top GitHub match for its description. |
| MagicPath (`MagicPathAI/agent-skills`) | Skill installed; CLI not usable yet | `.claude/skills/magicpath` | Needs a MagicPath account login, and `magicpath.ai` is blocked here |
| Storybook MCP (`@storybook/addon-mcp` 10.6.9) | Deferred to Phase 1 | Not installed | Needs an existing Storybook project; there is no app yet. Peer deps: `storybook ^10.6.9`, `@storybook/addon-vitest` |
| Vercel plugin (already in session) | Skills OK; MCP failed to connect | Session plugin | Proxy refused the Vercel MCP host |
| TinyFish plugin (already in session) | MCP failed to connect | Session plugin | Proxy tunnel error |

Installed with each project's official `npx skills add <repo> -a claude-code`
installer at **project scope**. The cloud container is ephemeral, so user-level
installs would vanish; project scope travels with the repo.

**No duplicates.** ui-ux-pro-max also ships `design-system`, `brand`, `slides`
and similar skills in its repo. I installed only the core `ui-ux-pro-max` skill so
it doesn't overlap the shadcn and Taste skills.

**Security review:** skills run with agent permissions, so I read their scripts.
The only network calls are opt-in helpers: Taste's map-data baker (OpenStreetMap
Overpass) and photo search, and MagicPath's CLI. Taste Skill registers a **Stop
hook** (`scripts/gate.mjs`, a finish-quality gate). It does nothing until a build
is armed with `gate.mjs --start`.

### Storybook AI: addon, MCP, or both?
**Both.** `@storybook/addon-mcp` is a Storybook addon that runs an **MCP server
inside the Storybook dev server**, by default at `http://localhost:6006/mcp`. It
now lives in the main `storybookjs/storybook` monorepo; the old `storybookjs/mcp`
repo is archived. It lets the agent:
- list and read component documentation and stories
- write and preview stories (`preview-stories`)
- run component tests via the Vitest addon

How it helps us: every component (RoomCard, AmenityGrid, EnquiryForm…) gets
built and checked in isolation, and the agent sees the real component catalogue
before writing a page, so it reuses components instead of duplicating them.

Phase 1 setup:
```
npx storybook@latest init        # pick @storybook/nextjs-vite
npx storybook add @storybook/addon-mcp
claude mcp add --transport http storybook http://localhost:6006/mcp --scope project
```
Not yet verified: support for the non-Vite `@storybook/nextjs` framework, because
storybook.js.org is blocked. The peer dependency on `@storybook/addon-vitest`
points to the Vite builder, so the plan uses `nextjs-vite`.

### Network hosts this environment currently refuses
`blisshomespg.com`, `ui.shadcn.com` (the shadcn CLI and MCP fetch components from
here), `storybook.js.org`, `usefulai.com`, `magicpath.ai`, `vercel.com` /
`api.vercel.com`, Vercel MCP, Wikimedia/Unsplash (Taste Skill photo search).
npm, GitHub and Google Fonts work.

---

## 2. Tool breakdown and where each fits

| Tool | What it does | When we use it |
|---|---|---|
| **ui-ux-pro-max** | Local searchable database: styles, palettes, font pairings, 141 UX/a11y rules, Next.js and shadcn stack rules; outputs persisted design-system docs and tokens (CSS/DTCG) | Phase 1 design system (`MASTER.md` + per-page overrides); UX and a11y checks on every component; pre-delivery checklist |
| **Taste Skill** | Opinionated "anti-AI-slop" rules for company sites. Classifies us as a **place**: photo-led, one idea per screen, flat colour, no gimmick effects. Palette and type dealer, copy linter, browser-based finish gate | Design direction, copy voice, page planning, final QA gate per page |
| **shadcn skill + MCP** | Correct shadcn usage (semantic tokens, Field forms, composition) plus registry search, view and install | Building every UI primitive and form |
| **Storybook + addon-mcp** | Component workshop plus an MCP endpoint for the agent | Phase 1 onward: each component built, documented, a11y-tested in isolation |
| **Extract Design System** | Pulls colours, type, spacing, radii and shadows from a public URL into `tokens.json/css` | Only if the client has an existing brand site or logo colours to honour. **Not** to clone the reference site |
| **MagicPath** | AI canvas for designing and exporting React components | Optional: quick visual explorations to show the client before coding, if you have an account |
| **Vercel plugin** | Deploy, env vars, Blob, Marketplace DBs, BotID, analytics guidance | Phase 1 previews through launch |

---

## 3. Reference website analysis

**Done: see `docs/reference-analysis.md`.** (The note below is from before the host was allowed.)

`blisshomespg.com` is refused by this environment's network policy, both from
the container and from the web fetcher. I have **not** analysed it, and nothing
here is presented as its content. Once the host is allowed (see "What I need
from you"), I'll do the full pass you asked for: sitemap, room presentation,
amenities, pricing, enquiry flow, trust signals, and gaps.

To keep planning moving, the sections below rely on **general PG-market domain
knowledge**. They are marked as assumptions and will be reconciled against the
reference site.

---

## 4. Proposed website structure (draft)

```
/                          Home
/properties                All properties (filter: area, gender, sharing, budget)  ← only if multi-property
/properties/[slug]         Property detail: rooms, prices, amenities, food, rules, map, gallery, enquire
/rooms                     Room types compared (single / double / triple sharing…)
/amenities                 Facilities & services (included vs. paid extra)
/food                      Meal plan / weekly menu (if meals are offered)
/location                  Map, travel times to colleges/offices/transit, nearby essentials
/gallery                   Photos, grouped by property and space
/about                     Story, owner/manager, values, safety approach
/faq                       Deposits, notice period, visitors, timings, documents
/contact                   Enquiry form, schedule a visit, WhatsApp, call, directions
/policies/house-rules      House rules (also linked from property pages)
/privacy  /terms
/admin                     Owner panel (Payload CMS): content + enquiries inbox
```

Primary nav (≤ 6): Properties (or Rooms) · Amenities · Location · Gallery · FAQ ·
**Enquire** (persistent button). On mobile, a sticky bottom bar with **Call**,
**WhatsApp** and **Schedule visit**.

Home order (one idea per screen): hero (real photo, what it is and for whom,
"from ₹X/month" once real prices exist) → visit and contact block → rooms and
prices → what's included → the place (photos) → location and commute → proof
(reviews, safety) → FAQ teaser → enquiry close.

## 5. Feature recommendations

**Essential (MVP)**
- Rooms by sharing type with price, deposit, what's included, availability status (owner-editable)
- Amenities with a clear "included vs. extra" split
- Photo gallery with real photos and a lightbox
- Location: map, commute times, nearby essentials
- Enquiry form (name, phone, move-in date, sharing preference, property, message), with confirmation and owner email
- Schedule-a-visit request (preferred date/time slot)
- WhatsApp click-to-chat and tap-to-call everywhere
- FAQ and house rules
- Owner admin: edit rooms, prices, availability, photos, FAQs; enquiries inbox with status (new / contacted / visited / converted)
- SEO: schema.org `LodgingBusiness`/`Hostel`, sitemap, Open Graph, local-SEO pages per area
- Accessibility (WCAG 2.2 AA), fast mobile performance, spam protection

**Optional / later**
- Google reviews widget or curated testimonials
- Weekly food menu managed in admin
- Comparison of properties or rooms side by side
- Virtual tour or video walkthrough
- Online token/booking payment (Razorpay)
- Resident portal: rent receipts, complaints, notices
- Multi-language (e.g. English + regional language)
- Referral offer, CRM/Sheets export of enquiries

## 6. Suggested tech stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 16** (App Router, TypeScript) | SEO-critical marketing pages (static/ISR) plus server actions for forms in one codebase |
| Styling/UI | **Tailwind CSS v4 + shadcn/ui** | You asked for shadcn; components are owned source, so a custom look is possible |
| CMS + admin | **Payload CMS 3** (runs inside the Next app at `/admin`) | Gives the owner a real admin for rooms, prices, photos and enquiries without us building one. Code-defined, typed schemas. No per-seat SaaS fees. Supports Next ≥ 16.4.5 |
| Database | **PostgreSQL**, Neon via Vercel Marketplace | Relational data (properties → rooms → prices); managed free tier |
| Media | **Vercel Blob** (Payload storage adapter) | Photo uploads from admin, served via CDN with `next/image` optimisation |
| Email | **Resend** | Enquiry notifications and visitor confirmations |
| Forms | react-hook-form + zod, server actions | Typed validation shared by client and server |
| Spam | Vercel BotID (or Cloudflare Turnstile) | Invisible; no CAPTCHA friction |
| Components | **Storybook 10** (`nextjs-vite`) + addon-mcp + a11y + vitest | Component-driven build; the agent sees the catalogue |
| Testing | Vitest, Playwright (Chromium pre-installed) | Unit + end-to-end on the enquiry flow |
| Hosting | **Vercel** | Preview URL per branch/PR, native Next support, analytics |

Alternatives, if you prefer: **Supabase** (DB + storage + auth in one, but
we'd build the admin UI ourselves), or **Sanity** (hosted CMS, very polished
editor, paid tiers as the team grows).

## 7. Design direction (proposal, to be confirmed with real brand input)

**Working concept: "calm, lived-in, honest."** The site should feel like a
well-run home a parent would trust and a student or young professional would be
glad to live in. It should not look like a hotel brochure or a SaaS template.

- **Palette:** Taste Skill's hotel/guesthouse dealer gave *three stones*:
  stone ground `#eeecea`, surface `#e4e1dd`, ink `#333231`, muted olive accent
  `#5c6b54`. It reads as natural materials, calm and domestic. ui-ux-pro-max's
  default for our query was "trust blue `#2563EB` + orange CTA". I'm
  **rejecting** that as the generic look we want to avoid. If the client has a
  logo or brand colours, those win (Taste `start.mjs brand`).
- **Type:** a warm serif for headlines (Taste deals Vollkorn first) with Work
  Sans for UI and body text. Regular weights, sentence case, 16px+ body.
- **Imagery:** real photos of the actual rooms lead every screen, with no AI
  images. Where photos are missing, use a clearly labelled stand-in until the
  shoot.
- **Signature moves (original, not from the reference):**
  1. Price clarity table: each sharing type shows rent, deposit, and what's included or extra.
  2. "Walk to" block: nearby colleges, offices and transit as large-type distances and minutes.
  3. "A day here" strip: meal times, housekeeping, quiet hours, gate timing (client facts only).
  4. A sticky mobile action bar (Call · WhatsApp · Visit).
- **Rules we hold to:** WCAG AA contrast, 44px touch targets, visible focus,
  `prefers-reduced-motion`, no emoji icons (Lucide), no carousels or auto-tabs,
  one main action per screen, subtle hover motion only.

## 8. Development roadmap

| Phase | Scope | Exit criteria |
|---|---|---|
| **0 Discovery** (now) | Tools, reference analysis, requirements, client content checklist | You approve plan, stack and direction |
| **1 Foundation** | Scaffold Next + TS + Tailwind + shadcn; tokens from approved direction; Storybook + addon-mcp; lint/format/test; Vercel preview deploys | Empty app live on preview URL; Storybook MCP verified |
| **2 Design system** | `MASTER.md`, tokens, primitives and composite components (RoomCard, PriceTable, AmenityList, Gallery, EnquiryForm, StickyActionBar…) in Storybook | Design review sign-off on components |
| **3 Data and admin** | Payload collections: Property, Room/SharingType, Amenity, MediaAlbum, FAQ, Testimonial, Enquiry, SiteSettings | Owner can edit content in `/admin` |
| **4 Pages** | Home, properties, property detail, rooms, amenities, location, gallery, about, FAQ, contact | All pages responsive at 375/768/1024/1440; Taste gate passes |
| **5 Enquiry flow** | Form + visit scheduling, server validation, emails, spam protection, admin inbox statuses | E2E test: enquiry → email → admin |
| **6 Quality** | SEO (schema, sitemap, OG), Core Web Vitals, a11y audit, analytics | Lighthouse ≥ 95, axe clean |
| **7 Launch** | Real content load, domain + DNS, final QA, owner training doc | Production live |
| **8 Later** | Payments, resident portal, multi-language (as approved) | n/a |

---

## What I need from you

### Access and accounts
1. **Network:** allow these hosts on a project environment: `blisshomespg.com`,
   `www.blisshomespg.com`, `ui.shadcn.com`, `storybook.js.org`, `usefulai.com`,
   `magicpath.ai`, `vercel.com`, `api.vercel.com`.
2. **Deployment:** confirm Vercel (do you or the client own the account? Hobby
   or Pro? A Pro plan is needed for commercial use). Connect the GitHub repo to
   Vercel, or provide a `VERCEL_TOKEN` through the environment's credential form,
   not in chat.
3. **Domain:** existing domain? Registrar?
4. **Email for enquiries:** which inbox receives leads; can we verify the domain in Resend?
5. **MagicPath:** do you have an account? Otherwise we skip it.

### Business facts (I will not invent these)
6. Number of properties, city and areas; boys, girls or co-living?
7. Room or sharing types, rent, deposit, notice period. Show prices publicly, or "from ₹X"?
8. Food (veg/non-veg, meals per day), included services (Wi-Fi, laundry, housekeeping, power backup…)
9. House rules and timings; target residents (students, working professionals)
10. Brand: name, logo, colours, tone; languages needed
11. Photos: existing set, or a shoot planned?
12. MVP scope: enquiry-only, or online booking/payment?
13. Who updates content: the owner, a manager, or us?
