import { pg1Gallery } from "../galleries/pg-1"
import type { Property } from "../model"
import { draftProperty } from "./template"

/**
 * PG 1: Race Course. Owner-provided (2026-11-30): address, coordinates, Google Maps link,
 * 7 interior photos, girls only, intro line, rents and facilities (in the owner's words).
 * Still to come: deposits, beds available, meals, house rules, landmarks, exterior photos.
 * TODO(client): confirm the ₹7,000 twin room is AC, whether triple sharing is AC, and that
 * every room has an attached bathroom (the list says "Bed with Attached Bathroom").
 */
export const pg1: Property = {
  ...draftProperty(1),
  draft: false,
  gender: "girls",
  shortIntro: "Best living space for girls: a peaceful and secure environment.",
  fullIntro:
    "Best living space for girls: a peaceful and secure environment. Gas and the general light bill are included in the rent.",
  highlights: ["Gas & light bill included", "24-hour water", "Road-touch property", "Prime location"],
  address: {
    line: "B-25, Ashok Society, 4, Lions Hall Rd",
    area: "Race Course",
    city: "Vadodara",
    pincode: "390007",
  },
  geo: { lat: 22.311559, lng: 73.164164 },
  googleMapsUrl: "https://maps.app.goo.gl/SAbfw91cCTfUH9Ha7",
  roomTypes: [
    room("twin-non-ac", "Twin sharing, non-AC", 2, 5500, false),
    room("twin-ac", "Twin sharing, AC", 2, 7000, true),
    room("triple", "Triple sharing", 3, 6000, null),
  ],
  amenities: [
    // In your room
    { amenityId: "ac", included: null, note: "AC rooms" },
    { amenityId: "bed", included: null, note: "Comfortable mattress & pillow" },
    { amenityId: "attached-bath", included: null },
    { amenityId: "locker", included: null },
    // Shared at the PG
    { amenityId: "bills", included: true },
    { amenityId: "wifi", included: null, note: "High speed" },
    { amenityId: "ro-water", included: null, note: "RO purified" },
    { amenityId: "washing-machine", included: null },
    { amenityId: "hot-water", included: null, note: "Geyser" },
    { amenityId: "fridge", included: null },
    { amenityId: "gas-stove", included: null },
    { amenityId: "cctv", included: null },
    { amenityId: "housekeeping", included: null, note: "Daily cleaning" },
    { amenityId: "water-24h", included: null },
  ],
  gallery: pg1Gallery,
}

/** A room type from the owner's rent list; deposit and availability still to come. */
function room(id: string, label: string, occupants: number, rent: number, ac: boolean | null) {
  return {
    id,
    label,
    occupants,
    rentPerMonth: rent,
    deposit: null,
    availability: null,
    bedsAvailable: null,
    ac,
    bathroom: "attached" as const,
    furnishing: ["Bed, mattress & pillow", "Personal locker"],
    notes: null,
  }
}
