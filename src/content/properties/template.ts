import type { Property } from "../model"

/**
 * An empty PG entry. Every fact is null/empty until the owner provides it, so the UI shows
 * placeholders and never a guess (no assumed rooms, prices or amenities).
 */
export function draftProperty(n: number): Property {
  return {
    id: `pg-${n}`,
    slug: `pg-${n}`,
    name: null,
    label: `PG ${n}`,
    draft: true,
    gender: null,
    audience: null,
    shortIntro: null,
    fullIntro: null,
    special: null,
    highlights: [],
    address: { line: null, area: null, city: "Vadodara", pincode: null },
    geo: null,
    googleMapsUrl: null,
    landmarks: [],
    roomTypes: [],
    amenities: [],
    meals: { included: null, perDay: null, type: null, note: null },
    houseRules: null,
    schedule: null,
    contact: null,
    gallery: [],
  }
}
