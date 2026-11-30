import type { Metadata, Viewport } from "next"

import "./globals.css"
import { MobileActionBar } from "@/components/site/contact-actions"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteHeader } from "@/components/site/site-header"
import { TooltipProvider } from "@/components/ui/tooltip"
import { site } from "@/content/site"
import { headingFont, sansFont } from "@/lib/fonts"
import { cn } from "@/lib/utils"


export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${site.name}: PG accommodation`, template: `%s · ${site.name}` },
  description: "Rooms, prices, facilities and location for PG accommodation. Book a visit or enquire about availability.",
  // Draft build: keep out of search engines until launch (Phase 7).
  robots: { index: false, follow: false },
}

export const viewport: Viewport = {
  themeColor: "#eeecea",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("h-full antialiased", headingFont.variable, sansFont.variable)}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-sm bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <TooltipProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <MobileActionBar />
        </TooltipProvider>
      </body>
    </html>
  )
}
