/**
 * Read layer over the content files. Pages call these, never the raw arrays,
 * so Phase 3 can swap the bodies for CMS queries without touching components.
 */
import { amenityCatalogue, business, faqs, testimonials } from "@/content/business"
import type { GalleryCategory, GalleryImage, Property } from "@/content/model"
import { properties } from "@/content/properties"

export function getBusiness() {
  return business
}

export function getProperties(): Property[] {
  return properties
}

export function getProperty(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug)
}

/** The owner's name for the PG, else its area ("Race Course"), else its label ("Location Two"). */
export function propertyDisplayName(p: Property) {
  return p.name ?? p.address.area ?? p.label
}

/** A PG can be opened once the owner has given anything real about it. */
export function hasDetails(p: Property) {
  return Boolean(p.address.line || p.gallery.length || p.roomTypes.length || p.amenities.length || p.fullIntro || p.shortIntro)
}

/** Serializable summary for the (client) overview index and "other PGs" previews. */
export type PropertySummary = {
  slug: string
  number: number
  /** "Location One" … */
  label: string
  name: string
  hasName: boolean
  area: string | null
  gender: Property["gender"]
  rentFrom: number | null
  shortIntro: string | null
  highlights: string[]
  cover: GalleryImage | null
  photoCount: number
  openable: boolean
}

export function propertySummaries(): PropertySummary[] {
  return properties.map((p, i) => ({
    slug: p.slug,
    number: i + 1,
    label: p.label,
    name: propertyDisplayName(p),
    hasName: p.name != null,
    area: p.address.area,
    gender: p.gender,
    rentFrom: lowestRent(p),
    shortIntro: p.shortIntro,
    highlights: p.highlights,
    cover: coverImage(p) ?? null,
    photoCount: p.gallery.length,
    openable: hasDetails(p),
  }))
}

/** Union of amenities a PG has confirmed as included (for the general Facilities section). */
export function confirmedAmenities() {
  const ids = new Set(properties.flatMap((p) => p.amenities.filter((a) => a.included !== null).map((a) => a.amenityId)))
  return amenityCatalogue.filter((a) => ids.has(a.id))
}

/** Lowest confirmed monthly rent across room types (null if none confirmed). */
export function lowestRent(p: Property): number | null {
  const rents = p.roomTypes.map((r) => r.rentPerMonth).filter((n): n is number => n != null)
  return rents.length ? Math.min(...rents) : null
}

export function coverImage(p: Property): GalleryImage | undefined {
  return p.gallery.find((g) => g.featured) ?? p.gallery.find((g) => g.category === "exterior") ?? p.gallery[0]
}

export function galleryByCategory(p: Property) {
  const groups = new Map<GalleryCategory, GalleryImage[]>()
  for (const img of p.gallery) groups.set(img.category, [...(groups.get(img.category) ?? []), img])
  return groups
}

/** Amenities of a property joined with the catalogue (label + icon). */
export function propertyAmenities(p: Property) {
  return p.amenities.flatMap((a) => {
    const meta = amenityCatalogue.find((c) => c.id === a.amenityId)
    return meta ? [{ ...meta, included: a.included, note: a.note }] : []
  })
}

/** Stats with a real value only. Unknown numbers are hidden, never estimated. */
export function publishedStats() {
  return business.stats.filter((s) => s.value != null)
}

/** Per-property contact falls back to the business contact. */
export function contactFor(p?: Property) {
  return {
    phone: p?.contact?.phone ?? business.contact.phone,
    whatsapp: p?.contact?.whatsapp ?? business.contact.whatsapp,
  }
}

export { faqs, testimonials, amenityCatalogue }

export function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n)
}

export function whatsappHref(number: string, text?: string) {
  const q = text ? `?text=${encodeURIComponent(text)}` : ""
  return `https://wa.me/${number.replace(/\D/g, "")}${q}`
}

/** Google Maps directions link: coordinates first, else the owner's share URL, else the address. */
export function directionsHref(p: Property): string | null {
  // Coordinates give a true "directions to here" link (opens the Google Maps app on phones)
  if (p.geo) return `https://www.google.com/maps/dir/?api=1&destination=${p.geo.lat},${p.geo.lng}`
  if (p.googleMapsUrl) return p.googleMapsUrl
  if (p.address.line) {
    const full = [p.address.line, p.address.area, p.address.city, "Gujarat", p.address.pincode].filter(Boolean).join(", ")
    return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(full)}`
  }
  return null
}

/** Serializable summary of each location for the interactive city map (client component). */
export type MapLocation = {
  slug: string
  name: string
  hasName: boolean
  area: string | null
  gender: Property["gender"]
  rentFrom: number | null
  geo: Property["geo"]
  directions: string | null
}

export function mapLocations(): MapLocation[] {
  return properties.map((p) => ({
    slug: p.slug,
    name: propertyDisplayName(p),
    hasName: p.name != null,
    area: p.address.area,
    gender: p.gender,
    rentFrom: lowestRent(p),
    geo: p.geo,
    directions: directionsHref(p),
  }))
}
