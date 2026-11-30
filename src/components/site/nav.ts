import { testimonials } from "@/content/business"

export type NavItem = { href: string; label: string; /** opens the list of homes */ homesMenu?: boolean }

/** Primary navigation (homepage sections), shared by the header and the footer. */
export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/#our-pgs", label: "Our PGs", homesMenu: true },
  { href: "/#life", label: "Life at Dwarkesh PG" },
  // Reviews appear in the menu only once real reviews exist
  ...(testimonials.length ? [{ href: "/#reviews", label: "Reviews" }] : []),
  { href: "/#contact", label: "Contact" },
]

/** Minimal per-home data for the "Our PGs" menu. */
export type NavHome = { slug: string; label: string; name: string; area: string | null; openable: boolean }
