import type { Amenity, Business, Testimonial } from "./model"

const env = (v: string | undefined) => (v && v.trim() ? v.trim() : null)

/**
 * Facts confirmed by the owner so far: name "Dwarkesh PG", city Vadodara, Gujarat.
 * Everything else is null until supplied (see docs/content-checklist.md).
 */
export const business: Business = {
  name: env(process.env.NEXT_PUBLIC_SITE_NAME) ?? "Dwarkesh PG",
  nameGujarati: null, // proposed "દ્વારકેશ પીજી", awaiting the client's confirmation of spelling
  // Owner's idea (2026-11-30): PG = Permanent Goodvibes. Fun and youthful.
  nameMeaning: "Permanent Goodvibes",
  // No "home" as a noun (it read as renting a whole house). Change freely.
  tagline: "Your comfort zone, away from your hometown.",
  values: ["Comfort", "Care", "Community"],
  intro: null,
  city: "Vadodara",
  state: "Gujarat",
  foundedYear: null,
  owner: { name: null, message: null, photo: null },
  contact: {
    // Enquiries are by phone only (owner's decision); WhatsApp and email are not used.
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
    whatsapp: null,
    email: null,
    hours: null,
  },
  social: { instagram: null, googleReviews: null, youtube: null },
  // Shown only once a real number is provided. Never estimated.
  stats: [
    { id: "residents", label: "Residents hosted", value: null, suffix: "+" },
    { id: "locations", label: "PG locations in Vadodara", value: 5 }, // confirmed by the owner
    { id: "years", label: "Years running", value: null },
    { id: "beds", label: "Beds", value: null },
  ],
}

/** Amenity catalogue. Each property says which it has and whether rent covers it. */
export const amenityCatalogue: Amenity[] = [
  { id: "meals", label: "Meals", icon: "Utensils" },
  { id: "wifi", label: "Wi-Fi", icon: "Wifi" },
  { id: "ac", label: "Air conditioning", icon: "AirVent" },
  { id: "housekeeping", label: "Housekeeping", icon: "Sparkles" },
  { id: "laundry", label: "Laundry", icon: "WashingMachine" },
  { id: "power-backup", label: "Power backup", icon: "BatteryCharging" },
  { id: "hot-water", label: "Hot water", icon: "ShowerHead" },
  { id: "ro-water", label: "RO drinking water", icon: "GlassWater" },
  { id: "cctv", label: "CCTV & security", icon: "Cctv" },
  { id: "parking", label: "Parking", icon: "SquareParking" },
  { id: "study", label: "Study area", icon: "BookOpen" },
  { id: "fridge", label: "Refrigerator", icon: "Refrigerator" },
]

/** Real resident reviews only, added with permission. Empty until provided. */
export const testimonials: Testimonial[] = []

/** Questions to answer with the owner. Answers stay null until given. */
export const faqs: { id: string; question: string; answer: string | null }[] = [
  { id: "deposit", question: "How much is the deposit, and when is it refunded?", answer: null },
  { id: "notice", question: "What is the notice period to move out?", answer: null },
  { id: "food", question: "What meals are served, and at what times?", answer: null },
  { id: "visitors", question: "Are visitors allowed?", answer: null },
  { id: "timings", question: "Is there an entry time at night?", answer: null },
  { id: "documents", question: "What documents do I need to move in?", answer: null },
]
