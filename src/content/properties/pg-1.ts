import { pg1Gallery } from "../galleries/pg-1"
import type { Property } from "../model"
import { draftProperty } from "./template"

/**
 * PG 1: Race Course. Owner-provided so far (2026-11-30): address, coordinates, Google Maps
 * link, 7 interior photos. Still to come: name, boys/girls, intro, highlights, rooms & prices,
 * facilities, meals, house rules, landmarks, contact, exterior/bathroom photos.
 */
export const pg1: Property = {
  ...draftProperty(1),
  address: {
    line: "B-25, Ashok Society, 4, Lions Hall Rd",
    area: "Race Course",
    city: "Vadodara",
    pincode: "390007",
  },
  geo: { lat: 22.311559, lng: 73.164164 },
  googleMapsUrl: "https://maps.app.goo.gl/SAbfw91cCTfUH9Ha7",
  gallery: pg1Gallery,
}
