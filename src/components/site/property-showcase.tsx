import { ArrowUpIcon, MapPinIcon, MessageCircleIcon, NavigationIcon, PhoneIcon, XIcon } from "lucide-react"

import { ArchFrame } from "@/components/brand/jaali"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { Gallery } from "@/components/site/gallery"
import { MapCanvas } from "@/components/site/map-canvas"
import { Photo, Placeholder } from "@/components/site/placeholder"
import { DayHere, FacilityGrid, PriceTable } from "@/components/site/sections"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { Property } from "@/content/model"
import {
  contactFor,
  coverImage,
  directionsHref,
  formatINR,
  lowestRent,
  propertyAmenities,
  propertyDisplayName,
  whatsappHref,
  type PropertySummary,
} from "@/lib/content"
import { cn } from "@/lib/utils"

const genderLabel = { boys: "Boys PG", girls: "Girls PG", "co-living": "Co-living" } as const

function fullAddress(p: Property) {
  return [p.address.line, p.address.area, p.address.city, p.address.pincode].filter(Boolean).join(", ")
}

/** Sub-section heading inside a showcase. */
function Part({ id, title, children, className }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} data-stagger="" className={cn("scroll-mt-28 border-t border-border py-14 md:py-20", className)}>
      <h4 id={`${id}-title`} className="mb-10 font-heading text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium">
        {title}
      </h4>
      {children}
    </section>
  )
}

/**
 * One PG's "mini landing page", rendered inside the homepage and expanded in place by
 * <PropertyExplorer>. Same component for all five PGs; everything comes from the PG's data.
 * Open/close controls are plain links (#pg-N / #our-pgs) enhanced by the explorer, so they
 * also work without JavaScript.
 */
export function PropertyShowcase({
  property: p,
  number,
  total,
  others,
}: {
  property: Property
  number: number
  total: number
  others: PropertySummary[]
}) {
  const name = propertyDisplayName(p)
  const id = p.slug
  const rent = lowestRent(p)
  const contact = contactFor(p)
  const directions = directionsHref(p)
  const amenities = propertyAmenities(p)
  const parts = [
    { id: `${id}-photos`, label: "Photos" },
    { id: `${id}-rooms`, label: "Rooms & prices" },
    { id: `${id}-facilities`, label: "Facilities" },
    { id: `${id}-location`, label: "Location" },
    { id: `${id}-enquire`, label: "Enquire" },
  ]

  return (
    <div className="relative rounded-sm bg-indigo p-2 md:p-3">
      <div aria-hidden className="jaali-texture-light pointer-events-none absolute inset-0 rounded-sm" />
      <div className="relative rounded-sm bg-background">
        {/* ---------- header ---------- */}
        <header className="grid gap-10 p-6 md:grid-cols-12 md:items-end md:p-12">
          <div data-stagger="" className="flex flex-col gap-5 md:col-span-7">
            <p className="text-sm font-medium tracking-wide text-primary-active">
              PG {number} of {total}
              {p.address.area ? ` · ${p.address.area}` : ""}
            </p>
            <h3 id={`${id}-title`} tabIndex={-1} className="text-[clamp(2.6rem,6vw,5rem)] focus:outline-none">
              {name}
            </h3>
            {p.address.line ? (
              <p className="flex items-start gap-2 text-lg text-muted-foreground">
                <MapPinIcon className="mt-1 size-5 shrink-0 text-primary" aria-hidden />
                {fullAddress(p)}
              </p>
            ) : (
              <Placeholder>Full address</Placeholder>
            )}
            <div className="flex flex-wrap items-center gap-2 text-sm">
              {p.gender ? <Badge variant="secondary">{genderLabel[p.gender]}</Badge> : <Placeholder>Boys / girls</Placeholder>}
              <span className="text-muted-foreground">from</span>
              {rent != null ? <span className="font-medium tabular-nums">{formatINR(rent)}/month</span> : <Placeholder>₹ rent</Placeholder>}
              {p.gallery.length > 0 && <span className="text-muted-foreground">· {p.gallery.length} photos</span>}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`#${id}-enquire`} className={buttonVariants({ size: "lg" })}>
                Enquire about {name}
              </a>
              {directions && (
                <a href={directions} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline", size: "lg" })}>
                  <NavigationIcon data-icon="inline-start" aria-hidden />
                  Directions
                </a>
              )}
            </div>
          </div>
          <div data-showcase-cover="" className="md:col-span-5">
            <ArchFrame className="aspect-[4/5] w-full bg-secondary">
              <Photo image={coverImage(p)} label={`${name}: building or best room`} sizes="(min-width: 768px) 40vw, 100vw" />
            </ArchFrame>
          </div>
        </header>

        {/* ---------- sticky section menu ---------- */}
        <nav
          aria-label={`${name}: sections`}
          className="sticky top-0 z-30 border-y border-border bg-background/90 backdrop-blur-md"
        >
          <div className="flex items-center gap-1 overflow-x-auto px-4 py-2 md:px-12 [scrollbar-width:none]">
            {parts.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="min-h-11 shrink-0 rounded-full px-4 py-2.5 text-sm whitespace-nowrap text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                {s.label}
              </a>
            ))}
            <a
              href="#our-pgs"
              data-close-pg=""
              className="ml-auto flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-border px-4 py-2.5 text-sm font-medium whitespace-nowrap hover:border-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              <XIcon className="size-4" aria-hidden />
              Close details
            </a>
          </div>
        </nav>

        <div className="px-6 md:px-12">
          {/* A. Intro */}
          <section data-stagger="" aria-label={`About ${name}`} className="grid gap-10 py-14 md:grid-cols-12 md:py-20">
            <div className="md:col-span-7">
              <p className="font-heading text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug">
                {p.fullIntro ?? <Placeholder>A few lines about this PG, from the owner</Placeholder>}
              </p>
              {p.special && <p className="mt-6 text-lg text-muted-foreground">{p.special}</p>}
            </div>
            <div className="md:col-span-5">
              <p className="mb-3 text-sm text-muted-foreground">Highlights</p>
              {p.highlights.length ? (
                <ul className="flex flex-col divide-y divide-border border-y border-border">
                  {p.highlights.map((h) => (
                    <li key={h} className="py-3 text-lg">
                      {h}
                    </li>
                  ))}
                </ul>
              ) : (
                <Placeholder inline={false}>What makes this PG special: 2–4 short facts from the owner</Placeholder>
              )}
            </div>
          </section>

          {/* B. Photos: this PG only */}
          <Part id={`${id}-photos`} title="Photos">
            <Gallery images={p.gallery} galleryId={`${id}-gallery`} filterBy="category" />
            {p.gallery.length > 0 && !p.gallery.some((g) => g.category === "exterior") && (
              <p className="mt-4">
                <Placeholder>Building exterior photo, from the owner</Placeholder>
              </p>
            )}
          </Part>

          {/* D. Rooms & prices */}
          <Part id={`${id}-rooms`} title="Rooms & prices">
            <PriceTable rows={p.roomTypes} />
          </Part>

          {/* C. Facilities: only what this PG has */}
          <Part id={`${id}-facilities`} title="Facilities">
            <FacilityGrid items={amenities} />
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <div>
                <h5 className="mb-2 font-heading text-2xl">Food</h5>
                <p className="text-muted-foreground">
                  {p.meals.note ?? <Placeholder>Meals per day, veg/non-veg, timings</Placeholder>}
                </p>
              </div>
              <div>
                <h5 className="mb-2 font-heading text-2xl">House rules</h5>
                {p.houseRules?.length ? (
                  <ul className="flex list-disc flex-col gap-1 pl-5 text-muted-foreground">
                    {p.houseRules.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                ) : (
                  <Placeholder>Entry time, visitors, notice period, documents</Placeholder>
                )}
              </div>
            </div>
            {p.schedule?.length ? (
              <div className="mt-10">
                <h5 className="mb-4 font-heading text-2xl">A day here</h5>
                <DayHere schedule={p.schedule} />
              </div>
            ) : null}
          </Part>

          {/* E. Location: this PG's own */}
          <Part id={`${id}-location`} title="Location">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-7">
                {p.geo ? (
                  <MapCanvas
                    locations={[
                      {
                        slug: p.slug,
                        name,
                        hasName: p.name != null,
                        area: p.address.area,
                        gender: p.gender,
                        rentFrom: rent,
                        geo: p.geo,
                        directions,
                        number,
                      },
                    ]}
                    active={p.slug}
                    zoomSingle={15.5}
                    className="h-[360px] md:h-[440px]"
                    label={`Map showing ${name} in ${p.address.area ?? "Vadodara"}`}
                  />
                ) : (
                  <Placeholder inline={false}>Map pin appears once this PG&apos;s Google Maps link is added</Placeholder>
                )}
              </div>
              <div className="flex flex-col gap-6 md:col-span-5">
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-heading text-2xl leading-snug">{p.address.line ? fullAddress(p) : <Placeholder>Street and area</Placeholder>}</p>
                </div>
                <div>
                  <p className="mb-2 text-sm text-muted-foreground">Nearby</p>
                  {p.landmarks.length ? (
                    <ul className="flex flex-col divide-y divide-border border-y border-border">
                      {p.landmarks.map((l) => (
                        <li key={l.name} className="flex items-baseline justify-between gap-4 py-3">
                          <span>{l.name}</span>
                          <span className="text-sm whitespace-nowrap text-muted-foreground tabular-nums">
                            {l.minutes != null ? `${l.minutes} min ${l.mode ?? ""}` : ""}
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Placeholder inline={false}>Colleges, offices, bus/railway station and markets nearby, with travel time</Placeholder>
                  )}
                </div>
                {directions && (
                  <a href={directions} target="_blank" rel="noreferrer" className={cn(buttonVariants({ size: "lg" }), "w-fit")}>
                    <NavigationIcon data-icon="inline-start" aria-hidden />
                    Get directions in Google Maps
                  </a>
                )}
              </div>
            </div>
          </Part>

          {/* F. Enquire: pre-set to this PG */}
          <Part id={`${id}-enquire`} title={`Enquire about ${name}`}>
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-8">
                <EnquiryForm roomTypes={p.roomTypes} defaultLocation={p.slug} propertyName={name} />
              </div>
              <div className="flex flex-col gap-3 md:col-span-4">
                <p className="text-muted-foreground">Prefer to talk?</p>
                {contact.whatsapp ? (
                  <a
                    href={whatsappHref(contact.whatsapp, `Hi, I'm interested in a room at ${name} (${p.address.area ?? "Vadodara"}).`)}
                    className={buttonVariants({ variant: "outline", size: "lg" })}
                  >
                    <MessageCircleIcon data-icon="inline-start" aria-hidden />
                    WhatsApp about {name}
                  </a>
                ) : (
                  <Placeholder>WhatsApp number</Placeholder>
                )}
                {contact.phone ? (
                  <a href={`tel:${contact.phone}`} className={buttonVariants({ variant: "outline", size: "lg" })}>
                    <PhoneIcon data-icon="inline-start" aria-hidden />
                    {contact.phone}
                  </a>
                ) : (
                  <Placeholder>Phone number</Placeholder>
                )}
              </div>
            </div>
          </Part>

          {/* G. Other Dwarkesh PGs */}
          <Part id={`${id}-others`} title="Other Dwarkesh PGs">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {others.map((o) => (
                <li key={o.slug}>
                  {o.openable ? (
                    <a
                      href={`#${o.slug}`}
                      data-open-pg={o.slug}
                      className="group flex flex-col gap-3 rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                    >
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                        <Photo
                          image={o.cover ?? undefined}
                          label={o.name}
                          sizes="25vw"
                          className="transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      </span>
                      <span className="font-heading text-xl">{o.name}</span>
                      <span className="text-sm text-muted-foreground">{o.area ?? "Vadodara"} · Open details</span>
                    </a>
                  ) : (
                    <div className="flex flex-col gap-3 opacity-80">
                      <span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-secondary">
                        <Photo label={o.name} />
                      </span>
                      <span className="font-heading text-xl">{o.name}</span>
                      <span className="text-sm text-muted-foreground">Details coming soon</span>
                    </div>
                  )}
                </li>
              ))}
            </ul>
            <a
              href="#our-pgs"
              data-close-pg=""
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "mt-12")}
            >
              <ArrowUpIcon data-icon="inline-start" aria-hidden />
              Close details and back to all PGs
            </a>
          </Part>
        </div>
      </div>
    </div>
  )
}
