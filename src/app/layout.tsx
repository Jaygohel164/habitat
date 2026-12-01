import type { Metadata, Viewport } from "next"

import "./globals.css"
import { SmoothScroll } from "@/components/motion/smooth-scroll"
import { MobileActionBar } from "@/components/site/contact-actions"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TooltipProvider } from "@/components/ui/tooltip"
import { getBusiness, propertySummaries } from "@/lib/content"
import { fontVariables } from "@/lib/fonts"
import { cn } from "@/lib/utils"

const business = getBusiness()
const homes = propertySummaries().map(({ slug, label, name, area, openable }) => ({ slug, label, name, area, openable }))

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: business.nameMeaning
      ? `${business.name}: ${business.nameMeaning} · PG in ${business.city}`
      : `${business.name} · PG in ${business.city}`,
    template: `%s · ${business.name}`,
  },
  description: `${business.name}: ${homes.length} PG locations for students and working bachelors across ${business.city}, Gujarat. Comfortable rooms, not a hostel. See each PG, then call to book a visit.`,
  // Draft build: keep out of search engines until launch.
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#f5f6f2",
}

// Runs before first paint: marks JS (PG showcases switch from :target to scripted open)
// and motion (lattice covers never flash for reduced-motion or no-JS visitors).
const motionFlag = `document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: no-preference)').matches)document.documentElement.classList.add('motion')`

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("h-full antialiased", fontVariables)}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-[60] rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:ring-2 focus:ring-foreground focus:ring-offset-2 focus:outline-none"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <TooltipProvider>
          <SiteHeader name={business.name} phone={business.contact.phone} homes={homes} />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter business={business} count={homes.length} />
          <MobileActionBar phone={business.contact.phone} />
        </TooltipProvider>
      </body>
    </html>
  )
}
