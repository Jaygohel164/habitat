import { Vollkorn, Work_Sans } from "next/font/google"

// Display serif + plain sans (Taste Skill "place" pairing, see design-system/dwarkesh-pg/MASTER.md)
export const headingFont = Vollkorn({ subsets: ["latin"], variable: "--font-heading", display: "swap" })
export const sansFont = Work_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" })
