import { CityMap } from "@/components/site/city-map"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { Gallery, type GalleryItem } from "@/components/site/gallery"
import { Hero } from "@/components/site/hero"
import { Placeholder } from "@/components/site/placeholder"
import { PropertyExplorer } from "@/components/site/property-explorer"
import { PropertyShowcase } from "@/components/site/property-showcase"
import { FacilityGrid, FaqList, Reviews, Section, WhyUs } from "@/components/site/sections"
import {
  confirmedAmenities,
  coverImage,
  faqs,
  getBusiness,
  getProperties,
  mapLocations,
  propertyDisplayName,
  propertySummaries,
  publishedStats,
  testimonials,
  whatsappHref,
} from "@/lib/content"

export default function HomePage() {
  const business = getBusiness()
  const properties = getProperties()
  const summaries = propertySummaries()
  const total = properties.length
  // Hero photo: the first PG with a cover
  const heroCover = properties.map((p) => coverImage(p)).find(Boolean)
  // Homepage gallery: every PG's photos, each tagged with its PG (filter by PG)
  const allPhotos: GalleryItem[] = properties.flatMap((p) => p.gallery.map((g) => ({ ...g, group: propertyDisplayName(p) })))

  return (
    <>
      <Hero
        city={business.city}
        cover={heroCover}
        coverLabel="building front or best room, in daylight"
        whatsappHref={business.contact.whatsapp ? whatsappHref(business.contact.whatsapp, `Hi, I'm looking for a PG room at ${business.name}.`) : null}
      />

      <Section id="about" eyebrow="About Dwarkesh PG" title="A local PG business in Vadodara.">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="font-heading text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug">
              {business.intro ?? <Placeholder>How Dwarkesh PG started and what it stands for, in the owner&apos;s words</Placeholder>}
            </p>
          </div>
          <div className="flex flex-col gap-3 md:col-span-5">
            <p className="text-sm text-muted-foreground">From the owner</p>
            <p className="text-lg">{business.owner.message ?? <Placeholder>A short note from the owner, with name and photo</Placeholder>}</p>
          </div>
        </div>
      </Section>

      <Section
        id="our-pgs"
        eyebrow="Our PGs"
        title="Explore our PG locations."
        intro={`${total} Dwarkesh PG homes across ${business.city}. Open any one to see its photos, rooms, facilities and exact location.`}
        tone="band"
      >
        <PropertyExplorer
          summaries={summaries}
          showcases={properties.map((p, i) => ({
            slug: p.slug,
            node: <PropertyShowcase property={p} number={i + 1} total={total} others={summaries.filter((s) => s.slug !== p.slug)} />,
          }))}
        />
      </Section>

      <Section id="why" eyebrow="Why Dwarkesh PG" title="Why people choose Dwarkesh PG." tone="indigo">
        <WhyUs stats={publishedStats()} reasons={[null, null, null]} />
      </Section>

      <Section
        id="facilities"
        eyebrow="Facilities & services"
        title="What living at Dwarkesh PG includes."
        intro="Each PG lists its own facilities in its details. Here is what our PGs offer overall."
      >
        <FacilityGrid items={confirmedAmenities()} emptyText="Facilities and services across Dwarkesh PG, from the owner" />
      </Section>

      <Section
        id="gallery"
        eyebrow="Gallery"
        title="See every corner before you visit."
        intro="Real photos from our PGs. Filter by PG, and tap any photo to view it full screen."
        tone="band"
      >
        <Gallery images={allPhotos} galleryId="home-gallery" filterBy="group" />
      </Section>

      {testimonials.length > 0 && (
        <Section id="reviews" eyebrow="Reviews" title="What residents say.">
          <Reviews items={testimonials} googleUrl={business.social.googleReviews} />
        </Section>
      )}

      <Section
        id="find-us"
        eyebrow="Find us"
        title={`${total} Dwarkesh PG homes across ${business.city}.`}
        intro="Tap a pin for directions in Google Maps, or open that PG's details."
        tone="band"
      >
        <CityMap locations={mapLocations()} />
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Questions people ask before moving in.">
        <FaqList items={faqs} />
      </Section>

      <Section
        id="contact"
        eyebrow="Contact"
        title="Come and see your room first."
        intro="Leave your number and we'll call or WhatsApp to fix a visit time. Enquiring is free."
        tone="indigo"
      >
        <div className="max-w-3xl text-foreground [&_form]:bg-card">
          <EnquiryForm roomTypes={[]} locations={summaries.map((s) => ({ id: s.slug, label: s.area ? `${s.name} · ${s.area}` : s.name }))} />
        </div>
      </Section>
    </>
  )
}
