import { Hind_Vadodara, Rasa } from "next/font/google"

/*
 * Direction A type pairing (design-system/dwarkesh-pg/MASTER.md):
 * - Rasa: warm serif with a matching Gujarati design, for headings
 * - Hind Vadodara: Gujarati/Latin sans named after the city, for text and UI
 * Add the "gujarati" subset once the owner confirms Gujarati copy for the site.
 */
export const headingFont = Rasa({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
})

export const sansFont = Hind_Vadodara({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})
