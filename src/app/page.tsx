import { VadodaraSkyline } from "@/components/brand/vadodara-skyline"
import { CityMap } from "@/components/site/city-map"
import { CallBlock } from "@/components/site/call-block"
import { Hero } from "@/components/site/hero"
import { LifeSection, lifePhotos } from "@/components/site/life-section"
import { PropertyExplorer } from "@/components/site/property-explorer"
import { PropertyShowcase } from "@/components/site/property-showcase"
import { FaqList, Reviews, Section } from "@/components/site/sections"
import {
  coverImage,
  faqs,
  getBusiness,
  getProperties,
  mapLocations,
  propertyDisplayName,
  propertySummaries,
  testimonials,
} from "@/lib/content"

export default function HomePage() {
  const business = getBusiness()
  const properties = getProperties()
  const summaries = propertySummaries()
  const total = properties.length
  // Hero photos: the first PG with a cover, plus one of its rooms; labels are real facts
  // (the PG's name and the photo's room type)
  const heroPg = properties.find((p) => coverImage(p))
  const heroCover = heroPg && coverImage(heroPg)
  const heroRoom = heroPg?.gallery.find((g) => g.category === "room" && g.src !== heroCover?.src)
  const heroName = heroPg ? propertyDisplayName(heroPg) : business.city
  const heroPhotos = [
    { image: heroCover, note: heroName },
    ...(heroRoom ? [{ image: heroRoom, note: `${heroName}, a bedroom` }] : []),
  ]

  return (
    <>
      <Hero
        name={business.name}
        meaning={business.nameMeaning}
        tagline={business.tagline}
        values={business.values}
        count={total}
        city={business.city}
        photos={heroPhotos}
        phone={business.contact.phone}
      />

      <Section
        id="our-pgs"
        eyebrow="Our PGs"
        title={`${total} PGs across ${business.city}.`}
        intro="For students and working bachelors. Pick a PG to see its photos, rooms, facilities and exact location, then call to visit."
      >
        <PropertyExplorer
          summaries={summaries}
          showcases={properties.map((p, i) => ({
            slug: p.slug,
            node: <PropertyShowcase property={p} number={i + 1} total={total} others={summaries.filter((s) => s.slug !== p.slug)} />,
          }))}
        />
      </Section>

      <Section
        id="find-us"
        eyebrow="Find us"
        title={`Find us across ${business.city}.`}
        intro="Tap a pin for directions in Google Maps, or open that PG's details."
      >
        <CityMap locations={mapLocations()} />
      </Section>

      <Section
        id="life"
        eyebrow="Life at Dwarkesh PG"
        title="Comfort, not a hostel."
        tone="band"
      >
        <LifeSection photos={lifePhotos(properties.flatMap((p) => p.gallery))} />
      </Section>

      {testimonials.length > 0 && (
        <Section id="reviews" eyebrow="Reviews" title="What residents say.">
          <Reviews items={testimonials} googleUrl={business.social.googleReviews} />
        </Section>
      )}

      <Section id="faq" eyebrow="FAQ" title="Before you move in.">
        <FaqList items={faqs} />
      </Section>

      <Section
        id="contact"
        eyebrow="Contact"
        title="Ready for permanent goodvibes?"
        intro="Call to ask about rooms and prices, or to fix a time to see any of our PGs in person."
        tone="deep"
      >
        <CallBlock phone={business.contact.phone} hours={business.contact.hours} />
        <VadodaraSkyline className="mt-20 -mb-24 text-white/60 md:-mb-36" />
      </Section>
    </>
  )
}
