import { location1Gallery } from "./galleries/location-1"
import type { Property, RoomType } from "./model"

/**
 * All Dwarkesh PG locations in Vadodara.
 *
 * 5 locations (confirmed by the owner). When a location's details arrive, replace its
 * `draftLocation(n)` entry with a full object, set `draft: false`, add `geo` (from its
 * Google Maps link) so its pin appears on the city map, and drop photos into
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

/** One empty location; every fact stays null until the owner provides it. */
const draftLocation = (n: number): Property => ({
  id: `location-${n}`,
  slug: `location-${n}`,
  name: null,
  label: `Location ${n}`,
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
  amenities: ["meals", "wifi", "ac", "housekeeping", "laundry", "power-backup", "hot-water", "cctv"].map((amenityId) => ({
    amenityId,
    included: null,
  })),
  meals: { included: null, perDay: null, type: null, note: null },
  houseRules: null,
  schedule: null,
  contact: null,
  gallery: [],
})

/** The owner has confirmed 5 Dwarkesh PG locations in Vadodara. */
export const properties: Property[] = [
  {
    ...draftLocation(1),
    // Provided by the owner, 2026-11-30 (address, coordinates and Google Maps link).
    address: {
      line: "B-25, Ashok Society, 4, Lions Hall Rd",
      area: "Race Course",
      city: "Vadodara",
      pincode: "390007",
    },
    geo: { lat: 22.311559, lng: 73.164164 },
    googleMapsUrl: "https://maps.app.goo.gl/SAbfw91cCTfUH9Ha7",
    gallery: location1Gallery,
  },
  draftLocation(2),
  draftLocation(3),
  draftLocation(4),
  draftLocation(5),
]
