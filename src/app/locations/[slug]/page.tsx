import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeftIcon } from "lucide-react"

import { ArchFrame, LatticeReveal } from "@/components/brand/jaali"
import { Reveal, SplitHeading } from "@/components/motion/reveal"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { Gallery } from "@/components/site/gallery"
import { Photo, Placeholder } from "@/components/site/placeholder"
import { DayHere, Facilities, LocationBlock, PriceTable, Section } from "@/components/site/sections"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  contactFor,
  coverImage,
  formatINR,
  getBusiness,
  getProperties,
  getProperty,
  lowestRent,
  propertyDisplayName,
  whatsappHref,
} from "@/lib/content"

export function generateStaticParams() {
  return getProperties().map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: PageProps<"/locations/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const p = getProperty(slug)
  if (!p) return {}
  const name = propertyDisplayName(p)
  return {
    title: p.seo?.title ?? name,
    description:
      p.seo?.description ??
      `${name} in ${p.address.area ? `${p.address.area}, ` : ""}${p.address.city}: rooms, prices, photos, food and directions.`,
  }
}

const genderLabel = { boys: "Boys PG", girls: "Girls PG", "co-living": "Co-living" } as const

export default async function LocationPage({ params }: PageProps<"/locations/[slug]">) {
  const { slug } = await params
  const p = getProperty(slug)
  if (!p) notFound()

  const business = getBusiness()
  const name = propertyDisplayName(p)
  const rent = lowestRent(p)
  const contact = contactFor(p)

  return (
    <>
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-8 pb-20 sm:px-6 md:grid-cols-12 md:items-end md:pt-14 lg:px-8">
        <div className="flex flex-col gap-6 md:col-span-6">
          <Link href="/#locations" className="flex w-fit items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeftIcon className="size-4" aria-hidden /> All locations
          </Link>
          <p className="text-sm font-medium tracking-wide text-primary">
            {p.address.area ?? <Placeholder>Area</Placeholder>}, {p.address.city}
          </p>
          <SplitHeading as="h1" mode="rise" className="text-[clamp(2.75rem,6.5vw,5.5rem)]">
            {name}
          </SplitHeading>
          <Reveal className="flex flex-col gap-6">
            <p data-reveal="" className="text-lg text-muted-foreground">
              {p.intro ?? <Placeholder>Two lines about this location from the owner</Placeholder>}
            </p>
            <dl data-reveal="" className="grid grid-cols-3 gap-4 border-y border-border py-5">
              <div>
                <dt className="text-sm text-muted-foreground">For</dt>
                <dd className="mt-1">{p.gender ? <Badge variant="secondary">{genderLabel[p.gender]}</Badge> : <Placeholder>Boys / girls</Placeholder>}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Rent from</dt>
                <dd className="mt-1 font-heading text-2xl tabular-nums">{rent != null ? formatINR(rent) : <Placeholder>₹</Placeholder>}</dd>
              </div>
              <div>
                <dt className="text-sm text-muted-foreground">Meals</dt>
                <dd className="mt-1">
                  {p.meals.included == null ? <Placeholder>to confirm</Placeholder> : p.meals.included ? `${p.meals.perDay ?? ""} included`.trim() : "Not included"}
                </dd>
              </div>
            </dl>
            <div data-reveal="" className="flex flex-col gap-3 sm:flex-row">
              <a href="#enquire" className={buttonVariants({ size: "lg" })}>
                Book a visit
              </a>
              {contact.whatsapp && (
                <a href={whatsappHref(contact.whatsapp, `Hi, I'm interested in a room at ${name}.`)} className={buttonVariants({ variant: "outline", size: "lg" })}>
                  WhatsApp this location
                </a>
              )}
            </div>
          </Reveal>
        </div>
        <ArchFrame className="aspect-[4/5] w-full bg-secondary md:col-span-6">
          <Photo image={coverImage(p)} label={`${p.label}: building front`} priority sizes="(min-width: 768px) 50vw, 100vw" />
          <LatticeReveal cols={6} rows={8} />
        </ArchFrame>
      </section>

      <Section id="rooms" eyebrow="Rooms & prices" title="Rooms at this location." tone="band">
        <PriceTable rows={p.roomTypes} />
      </Section>

      <Section id="gallery" eyebrow="Photos" title="Inside this PG." intro="Tap any photo to view it full screen.">
        <Gallery images={p.gallery} galleryId={`gallery-${p.slug}`} />
      </Section>

      <Section id="facilities" eyebrow="Facilities" title="What your rent covers here." tone="band">
        <Facilities property={p} />
      </Section>

      <Section id="rules" eyebrow="Food & house rules" title="Good to know before you move in.">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl">Food</h3>
            <p className="text-lg text-muted-foreground">
              {p.meals.note ?? <Placeholder>Meals per day, veg/non-veg, timings, weekly menu</Placeholder>}
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="text-3xl">House rules</h3>
            {p.houseRules?.length ? (
              <ul className="flex list-disc flex-col gap-2 pl-5 text-lg text-muted-foreground">
                {p.houseRules.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
            ) : (
              <Placeholder inline={false}>Entry time at night, visitors, notice period, documents needed</Placeholder>
            )}
          </div>
        </div>
      </Section>

      <Section id="day" eyebrow="A day here" title="How a day runs here." tone="band">
        <DayHere schedule={p.schedule} />
      </Section>

      <Section id="location" eyebrow="Location" title="Getting here.">
        <LocationBlock property={p} />
      </Section>

      <Section id="enquire" eyebrow="Book a visit" title={`Visit ${p.name ?? "this location"} first.`} tone="indigo">
        <div className="max-w-3xl text-foreground [&_form]:bg-card">
          <EnquiryForm roomTypes={p.roomTypes} locations={[]} defaultLocation={p.slug} />
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Questions? {contact.phone ? <a className="underline underline-offset-4" href={`tel:${contact.phone}`}>{contact.phone}</a> : <Placeholder>Phone</Placeholder>} · {business.name}
        </p>
      </Section>
    </>
  )
}
