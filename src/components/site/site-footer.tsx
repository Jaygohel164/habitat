import Link from "next/link"

import { JaaliDivider } from "@/components/brand/jaali"
import { navItems } from "@/components/site/nav"
import { Placeholder } from "@/components/site/placeholder"
import type { Business } from "@/content/model"

export function SiteFooter({ business }: { business: Business }) {
  const { contact, social } = business
  return (
    <footer className="dark relative overflow-hidden bg-background pb-24 text-foreground md:pb-0">
      <div aria-hidden className="jaali-texture-light pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:px-8">
        <p className="font-heading text-[clamp(3rem,10vw,8.5rem)] leading-none font-medium tracking-tight">{business.name}</p>
        <JaaliDivider tone="sandstone" className="mt-6 h-5" />
        <div className="mt-14 grid gap-10 border-t border-border py-12 md:grid-cols-3">
          <p className="max-w-xs text-muted-foreground">
            {business.tagline ?? <Placeholder>One line about Dwarkesh PG from the owner</Placeholder>}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2">
              {navItems.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {n.label}
                  </Link>
                </li>
              ))}
              {social.instagram && (
                <li>
                  <a href={social.instagram} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-foreground">
                    Instagram
                  </a>
                </li>
              )}
            </ul>
          </nav>
          <address className="flex flex-col gap-2 not-italic text-muted-foreground">
            <span>{business.city}, {business.state}</span>
            <span>{contact.phone ? <a href={`tel:${contact.phone}`}>{contact.phone}</a> : <Placeholder>Phone</Placeholder>}</span>
            <span>{contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Placeholder>Email</Placeholder>}</span>
            <span>{contact.hours ?? <Placeholder>Visiting hours</Placeholder>}</span>
          </address>
        </div>
        <p className="border-t border-border py-6 text-xs text-muted-foreground">
          © {business.name}. Draft build: dashed boxes are waiting for the owner&apos;s details. Map data © OpenStreetMap contributors.
        </p>
      </div>
    </footer>
  )
}
