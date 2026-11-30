import Link from "next/link"

import { navItems } from "@/components/site/site-header"
import { Placeholder } from "@/components/site/placeholder"
import { site } from "@/content/site"

export function SiteFooter() {
  const { contact } = site
  return (
    <footer className="dark bg-background pb-20 text-foreground md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="flex flex-col gap-3">
          <p className="font-heading text-3xl">{site.name}</p>
          <p className="text-sm text-muted-foreground">
            {site.tagline ?? <Placeholder>One-line description from the client</Placeholder>}
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-2 text-sm">
            {navItems.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-muted-foreground hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/design-system" className="text-muted-foreground hover:text-foreground">
                Design system
              </Link>
            </li>
          </ul>
        </nav>
        <address className="flex flex-col gap-2 text-sm not-italic text-muted-foreground">
          <span>{contact.address ?? <Placeholder>Street and area</Placeholder>}</span>
          <span>
            {contact.phone ? <a href={`tel:${contact.phone}`}>{contact.phone}</a> : <Placeholder>Phone</Placeholder>}
          </span>
          <span>
            {contact.email ? (
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            ) : (
              <Placeholder>Email</Placeholder>
            )}
          </span>
        </address>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-muted-foreground sm:px-6 lg:px-8">
          © {site.name}. Draft build: content marked with dashed boxes is awaiting the client.
        </p>
      </div>
    </footer>
  )
}
