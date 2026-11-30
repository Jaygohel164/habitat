import { testimonials } from "@/content/business"

/** Primary navigation (all homepage sections), shared by the header and the footer. */
export const navItems = [
  { href: "/", label: "Home" },
  { href: "/#about", label: "About" },
  { href: "/#our-pgs", label: "Our PGs" },
  { href: "/#facilities", label: "Facilities" },
  { href: "/#gallery", label: "Gallery" },
  // Reviews appear in the menu only once real reviews exist
  ...(testimonials.length ? [{ href: "/#reviews", label: "Reviews" }] : []),
  { href: "/#contact", label: "Contact" },
]
