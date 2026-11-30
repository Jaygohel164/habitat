import type { Amenity, Business, Testimonial } from "./model"

const env = (v: string | undefined) => (v && v.trim() ? v.trim() : null)

/**
 * Facts confirmed by the owner so far: name "Dwarkesh PG", city Vadodara, Gujarat, phone 92744 99887.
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
    // Owner's number (2026-11-30); NEXT_PUBLIC_CONTACT_PHONE can override it.
    phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? "+919274499887",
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
  // In the room
  { id: "ac", label: "Air conditioning", icon: "AirVent", scope: "room" },
  { id: "bed", label: "Bed & mattress", icon: "BedDouble", scope: "room" },
  { id: "wardrobe", label: "Wardrobe", icon: "Shirt", scope: "room" },
  { id: "study-table", label: "Study table & chair", icon: "LampDesk", scope: "room" },
  { id: "attached-bath", label: "Attached bathroom", icon: "Bath", scope: "room" },
  { id: "locker", label: "Personal locker", icon: "LockKeyhole", scope: "room" },
  // Shared at the PG
  { id: "meals", label: "Meals", icon: "Utensils", scope: "shared" },
  { id: "wifi", label: "Wi-Fi", icon: "Wifi", scope: "shared" },
  { id: "housekeeping", label: "Housekeeping", icon: "Sparkles", scope: "shared" },
  { id: "laundry", label: "Laundry", icon: "WashingMachine", scope: "shared" },
  { id: "power-backup", label: "Power backup", icon: "BatteryCharging", scope: "shared" },
  { id: "hot-water", label: "Hot water", icon: "ShowerHead", scope: "shared" },
  { id: "ro-water", label: "RO drinking water", icon: "GlassWater", scope: "shared" },
  { id: "cctv", label: "CCTV & security", icon: "Cctv", scope: "shared" },
  { id: "parking", label: "Parking", icon: "SquareParking", scope: "shared" },
  { id: "study", label: "Study area", icon: "BookOpen", scope: "shared" },
  { id: "fridge", label: "Refrigerator", icon: "Refrigerator", scope: "shared" },
  { id: "washing-machine", label: "Washing machine", icon: "WashingMachine", scope: "shared" },
  { id: "gas-stove", label: "Gas stove", icon: "CookingPot", scope: "shared" },
  { id: "water-24h", label: "24-hour water supply", icon: "Droplets", scope: "shared" },
  { id: "bills", label: "Gas & general light bill", icon: "Receipt", scope: "shared" },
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
