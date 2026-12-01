import { Bricolage_Grotesque, Hind_Vadodara, Unbounded } from "next/font/google"

/*
 * Type system (design-system/dwarkesh-pg/MASTER.md → Typography):
 * Theme "Under the banyan" (2026-12-01): quiet, sentence-case type.
 * - Display: wide geometric capitals for the DWARKESH PG wordmark only (`wordmark` utility).
 * - Heading: Bricolage Grotesque for headings, PG names, prices, the tagline and lead lines.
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

export const headingFont = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-heading",
  display: "swap",
})

export const sansFont = Hind_Vadodara({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
})

/** All font CSS variables, for <html> and the Storybook decorator. */
export const fontVariables = [displayFont.variable, headingFont.variable, sansFont.variable].join(" ")
