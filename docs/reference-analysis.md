# Reference site analysis: blisshomespg.com

Crawled 2026-11-30: 58 sitemap URLs, Playwright renders at 1440px and 390px.
Purpose: learn **concepts, features and gaps**. We do not copy their visuals,
text or photos. Their facts (prices, areas, numbers) are **not** our client's facts.

## What they are
A PG brand with 5 properties in one city: 3 boys PGs, plus 2 girls PGs under a
"premium" sub-brand. Custom PHP site (Bootstrap/jQuery template), own blog CMS.

## Information architecture
- Nav (4 items): Our PGs (dropdown of 5) · Life at Bliss (community/events) · Our Story · Inquire Now
- Contact and FAQ are linked from the footer only
- Flat structure: one page per property; no listing, search, filters, or area hubs
- About 40 long-form blog posts: the strongest SEO asset (area guides, near-college posts, scam/deposit advice, cost comparisons, parent checklists)

## How a property page is structured (idea worth adapting)
1. Urgency label + H1 + intro + enquire button
2. Photo grid with lightbox (14–16 photos)
3. Amenity tiles (12)
4. Address + **rent list per sharing type** + contact
5. Neighbourhood block (the same 3 malls on every property: weak)
6. Closing CTA + map embed

## Pricing model (concept)
- Monthly rent **per sharing type** (single / 2 / 3 / 4 / 5 sharing), "starting from"
- Single and 2-sharing are often just "Available" (meaning price on request)
- Deposit is one month (FAQ only, not on property pages); 3 meals included in rent
- Their structured data and meta descriptions contradict the visible prices

## Enquiry flow
- `/enquire`: name, email, phone, property dropdown, requirements (all required). AJAX submit, then `/thankyou`
- Separate `/contact` form: first name, last name, email, phone, message
- Floating call + WhatsApp (prefilled message) buttons, but always one property's number
- Homepage popup on every load after 5 seconds (intrusive)
- No visit scheduling, callback, booking, token payment or chat

## Trust signals
- 3 short testimonials (no photos, dates or source); stats counters that look inflated
- CCTV/security claims; community event galleries (festivals, birthdays)
- Missing: Google rating, policies (house rules, notice, refunds), compliance docs, parent-focused info, privacy/terms

## Technical and SEO
- Good: unique titles/descriptions on property pages; JSON-LD (Hostel/LodgingBusiness, offers per sharing type, amenities)
- Bad: 12–25 MB pages, no lazy loading, 1–2 MB PNGs; horizontal scroll on desktop; H1 clipped on mobile; zoom disabled; text baked into images; missing H1/canonicals on several pages; no FAQPage schema

## What we adopt (as concepts)
- Price list per sharing type on each property page, plus deposit and what's included
- Property-level pages with photo gallery, amenities, map, enquire CTA
- WhatsApp with a prefilled message; call buttons
- Community/"life here" content (if the client has real events/photos)
- A local, practical blog (area guides, near-college, cost and safety advice) for SEO
- Structured data per property (LodgingBusiness/Hostel, offers, amenities)

## Where we beat it
1. Every room type priced, with deposit, notice period, lock-in and one-time fees in one consistent table
2. Availability per sharing type + schedule-a-visit + callback; optional token payment later
3. Short qualifying enquiry form (sharing, move-in month, budget); per-property contact routing
4. Listing page with filters (gender, area, budget, sharing) if the client has several properties
5. Real commute times per property (college, office, metro), not generic malls
6. Honest trust: verified reviews, safety and house-rules page, parent section, real numbers only
7. Fast (< 1 MB first load target), accessible, no popups, schema that matches visible content
8. FAQ with FAQPage schema; policies page

## Questions this raises for our client
- One property or several? Boys / girls / both (separate sub-brand?)
- Which sharing types exist, and are meals included in rent?
- Do they want availability shown publicly, and online token payment?
- Short-stay / intern pricing?
- Real event photos for a "life here" section? Reviews on Google?
