import { Hind_Vadodara, Kalam, Space_Grotesk, Unbounded } from "next/font/google"

/*
 * Type system (design-system/dwarkesh-pg/MASTER.md → Typography):
 * Theme "Notebook" (2026-12-01, owner's pick): a student's ruled notebook.
 * - Display: wide geometric capitals for the DWARKESH PG wordmark only (`wordmark` utility).
 * - Heading: Space Grotesk for headings, PG names, prices and lead lines.
 * - Hand: Kalam (handwriting) for a few notes only: the tagline, photo labels, the phone number.
 * - Sans: Hind Vadodara (Gujarati/Latin, named after the city) for text and UI.
 * Add the "gujarati" subset once the owner confirms Gujarati copy for the site.
 *
 * DISPLAY FONT LICENCE: the owner's pick is Scenesa (Funtype Foundry). Its free download is
 * personal-use only, and this repo is public, so the file is NOT committed. Until a
 * commercial licence is bought (funtypefonts.com), Unbounded (SIL Open Font Licence,
 * free for commercial use) stands in: same wide, geometric, all-caps character.
 * To switch once licensed:
 *   1. put the licensed file at src/fonts/scenesa-regular.woff2 (or .ttf)
 *   2. replace `displayFont` below with:
 *        import localFont from "next/font/local"
 *        export const displayFont = localFont({
 *          src: "../fonts/scenesa-regular.woff2", weight: "400",
 *          variable: "--font-display", display: "swap",
 *        })
 *   3. Scenesa has one weight: headings already render it at 400 (font-synthesis is off).
 */
export const displayFont = Unbounded({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-display",
  display: "swap",
})

export const headingFont = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
})

export const handFont = Kalam({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-hand",
  display: "swap",
})

export const sansFont = Hind_Vadodara({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

/** All font CSS variables, for <html> and the Storybook decorator. */
export const fontVariables = [displayFont.variable, headingFont.variable, handFont.variable, sansFont.variable].join(" ")
