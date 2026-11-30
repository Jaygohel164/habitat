/**
 * Compatibility adapter for the Phase 1 draft UI.
 *
 * The source of truth is now the multi-property model:
 *   src/content/model.ts · business.ts · properties.ts · src/lib/content.ts
 * This file maps it onto the shapes the draft homepage components expect.
 * New components should use src/lib/content.ts directly; delete this file once
 * the redesigned pages no longer import it.
 */
import type { RoomType } from "./model"
import { business, faqs as businessFaqs } from "./business"
import { properties } from "./properties"
import { formatINR, propertyAmenities, whatsappHref } from "@/lib/content"

export type SharingType = RoomType
export type Amenity = { id: string; label: string; included: boolean | null }
export type NearbyPlace = {
  id: string
  name: string | null
  kind: "college" | "office" | "transit" | "essentials"
  minutes: number | null
  mode: "walk" | "drive" | null
}
export type Faq = { id: string; question: string; answer: string | null }

const primary = properties[0]

export const site = {
  name: business.name,
  tagline: business.tagline,
  city: business.city,
  area: primary?.address.area ?? null,
  audience: primary?.gender ?? null,
  contact: {
    phone: business.contact.phone,
    whatsapp: business.contact.whatsapp,
    email: business.contact.email,
    address: primary?.address.line ?? null,
    visitingHours: business.contact.hours,
  },
}

export const sharingTypes: SharingType[] = primary?.roomTypes ?? []

export const amenities: Amenity[] = primary ? propertyAmenities(primary).map(({ id, label, included }) => ({ id, label, included })) : []

const kinds: NearbyPlace["kind"][] = ["college", "office", "transit", "essentials"]
export const nearby: NearbyPlace[] = kinds.map((kind, i) => {
  const lm = primary?.landmarks.find((l) => l.kind === kind || (kind === "essentials" && l.kind === "market"))
  return { id: `n${i + 1}`, name: lm?.name ?? null, kind, minutes: lm?.minutes ?? null, mode: lm?.mode ?? null }
})

export const faqs: Faq[] = businessFaqs

export { formatINR, whatsappHref }
