import type { Property, RoomType } from "./model"

/**
 * All Dwarkesh PG locations in Vadodara.
 *
 * The owner has not yet said how many locations there are, so this holds one
 * `draft` template. When details arrive: duplicate the object per location, fill
 * the facts, set `draft: false`, and drop photos into
 * public/properties/<slug>/<category>/ (see docs/content-checklist.md).
 */

const roomTemplate = (id: string, label: string, occupants: number): RoomType => ({
  id,
  label,
  occupants,
  rentPerMonth: null,
  deposit: null,
  availability: null,
  bedsAvailable: null,
  ac: null,
  bathroom: null,
  furnishing: null,
  notes: null,
})

export const properties: Property[] = [
  {
    id: "location-1",
    slug: "location-1",
    name: null,
    label: "Location 1",
    draft: true,
    gender: null,
    audience: null,
    intro: null,
    address: { line: null, area: null, city: "Vadodara", pincode: null },
    geo: null,
    googleMapsUrl: null,
    landmarks: [],
    roomTypes: [
      roomTemplate("single", "Single sharing", 1),
      roomTemplate("double", "Double sharing", 2),
      roomTemplate("triple", "Triple sharing", 3),
    ],
    amenities: [
      "meals",
      "wifi",
      "ac",
      "housekeeping",
      "laundry",
      "power-backup",
      "hot-water",
      "cctv",
    ].map((amenityId) => ({ amenityId, included: null })),
    meals: { included: null, perDay: null, type: null, note: null },
    houseRules: null,
    schedule: null,
    contact: null,
    gallery: [],
  },
]
