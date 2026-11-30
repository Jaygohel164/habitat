import Image from "next/image"
import Link from "next/link"

import { JaaliDivider } from "@/components/brand/jaali"
import { formatPhone } from "@/components/site/call-block"
import { FooterWordmark } from "@/components/site/footer-wordmark"
import { navItems } from "@/components/site/nav"
import { Placeholder } from "@/components/site/placeholder"
import type { Business } from "@/content/model"
import { countWord } from "@/lib/words"

export function SiteFooter({ business, count }: { business: Business; count: number }) {
  const { contact, social } = business
  return (
    <footer className="dark relative overflow-hidden bg-background pb-24 text-foreground md:pb-0">
      {/* A Vadodara landmark, softly blurred, rising behind the wordmark; fades into indigo above and below.
          TODO(client): trial photo of unknown licence. Replace with the owner's own photo or a
          freely licensed one before it goes to production. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[44rem] md:h-[48rem]">
        <Image
          src="/backgrounds/vadodara-dome-blur.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[50%_12%] opacity-90 mix-blend-soft-light"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,var(--background)_0%,transparent_28%,transparent_55%,var(--background)_100%)]" />
      </div>
      <div aria-hidden className="jaali-texture-light pointer-events-none absolute inset-0 opacity-70" />
      <div className="relative mx-auto max-w-6xl px-4 pt-20 sm:px-6 lg:px-8">
        <FooterWordmark
          name={business.name}
          meaning={business.nameMeaning}
          tagline={business.tagline}
          values={business.values}
          phone={contact.phone}
        />
        <JaaliDivider tone="sandstone" className="mt-14 h-5" />
        <div className="mt-10 grid gap-10 border-t border-border py-12 md:grid-cols-3">
          <p className="max-w-xs text-muted-foreground">
            {business.intro ??
              `Comfortable PG rooms for students and working bachelors, at ${countWord(count)} locations across ${business.city}.`}
          </p>
          <nav aria-label="Footer">
            <ul className="flex flex-col md:gap-2">
              {navItems.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground md:min-h-0"
                  >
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
            <span>{contact.phone ? <a href={`tel:${contact.phone}`}>{formatPhone(contact.phone)}</a> : <Placeholder>Phone</Placeholder>}</span>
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
