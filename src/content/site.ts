/**
 * Site content: Phase 1 stand-in for the Payload CMS collections (Phase 3).
 *
 * RULE: nothing here is invented client data. Anything the client has not
 * supplied is `null` and renders as a visible <Placeholder>. Swap values in as
 * the client confirms them; in Phase 3 this file is replaced by CMS queries
 * with the same shapes.
 */

export type SharingType = {
  id: string
  label: string // e.g. "Single sharing"
  occupants: number
  /** Monthly rent in INR. null = client to confirm */
  rentPerMonth: number | null
  /** Security deposit in INR. null = client to confirm */
  deposit: number | null
  availability: "available" | "few-left" | "full" | null
  notes: string | null
}

export type Amenity = {
  id: string
  label: string
  included: boolean | null // null = client to confirm included vs extra
}

export type NearbyPlace = {
  id: string
  name: string | null
  kind: "college" | "office" | "transit" | "essentials"
  minutes: number | null
  mode: "walk" | "drive" | null
}

export type Faq = {
  id: string
  question: string
  /** null = answer to be supplied by the client */
  answer: string | null
}

const env = (v: string | undefined) => (v && v.trim() ? v.trim() : null)

export const site = {
  name: env(process.env.NEXT_PUBLIC_SITE_NAME) ?? "Habitat",
  /** Client to confirm: one line on who it's for and where */
  tagline: null as string | null,
  city: null as string | null,
  area: null as string | null,
  /** "boys" | "girls" | "co-living", client to confirm */
  audience: null as string | null,
  contact: {
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    whatsapp: env(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
    email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
    /** Street and area only, client to confirm */
    address: null as string | null,
    visitingHours: null as string | null,
  },
}

/**
 * Sharing types are the common PG structure. Which ones the client offers,
 * and every price, is still to be confirmed.
 */
export const sharingTypes: SharingType[] = [
  { id: "single", label: "Single sharing", occupants: 1, rentPerMonth: null, deposit: null, availability: null, notes: null },
  { id: "double", label: "Double sharing", occupants: 2, rentPerMonth: null, deposit: null, availability: null, notes: null },
  { id: "triple", label: "Triple sharing", occupants: 3, rentPerMonth: null, deposit: null, availability: null, notes: null },
]

/** Candidate amenities to confirm with the client (included / extra / not offered). */
export const amenities: Amenity[] = [
  { id: "meals", label: "Meals", included: null },
  { id: "wifi", label: "Wi-Fi", included: null },
  { id: "housekeeping", label: "Housekeeping", included: null },
  { id: "laundry", label: "Laundry", included: null },
  { id: "power-backup", label: "Power backup", included: null },
  { id: "hot-water", label: "Hot water", included: null },
  { id: "security", label: "Security / CCTV", included: null },
  { id: "ac", label: "Air conditioning", included: null },
]

export const nearby: NearbyPlace[] = [
  { id: "n1", name: null, kind: "college", minutes: null, mode: null },
  { id: "n2", name: null, kind: "office", minutes: null, mode: null },
  { id: "n3", name: null, kind: "transit", minutes: null, mode: null },
  { id: "n4", name: null, kind: "essentials", minutes: null, mode: null },
]

/** Questions PG enquirers commonly ask. Answers come from the client. */
export const faqs: Faq[] = [
  { id: "deposit", question: "How much is the deposit, and when is it refunded?", answer: null },
  { id: "notice", question: "What is the notice period to move out?", answer: null },
  { id: "food", question: "What meals are served, and at what times?", answer: null },
  { id: "visitors", question: "Are visitors allowed?", answer: null },
  { id: "timings", question: "Is there an entry time at night?", answer: null },
  { id: "documents", question: "What documents do I need to move in?", answer: null },
]

export function formatINR(n: number) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n)
}

export function whatsappHref(number: string, text?: string) {
  const q = text ? `?text=${encodeURIComponent(text)}` : ""
  return `https://wa.me/${number.replace(/\D/g, "")}${q}`
}
