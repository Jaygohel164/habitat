import { CityMap } from "@/components/site/city-map"
import { CallBlock } from "@/components/site/call-block"
import { Hero } from "@/components/site/hero"
import { LifeSection, lifePhotos } from "@/components/site/life-section"
import { PropertyExplorer } from "@/components/site/property-explorer"
import { PropertyShowcase } from "@/components/site/property-showcase"
import { FaqList, Reviews, Section, WhyUs } from "@/components/site/sections"
import {
  coverImage,
  faqs,
  getBusiness,
  getProperties,
  mapLocations,
  propertySummaries,
  publishedStats,
  testimonials,
} from "@/lib/content"

export default function HomePage() {
  const business = getBusiness()
  const properties = getProperties()
  const summaries = propertySummaries()
  const total = properties.length
  // Hero photo: the first PG with a cover
  const heroCover = properties.map((p) => coverImage(p)).find(Boolean)

  return (
    <>
      <Hero
        city={business.city}
        cover={heroCover}
        coverLabel="building front or best room, in daylight"
        phone={business.contact.phone}
      />


      <Section
        id="our-pgs"
        eyebrow="Our PGs"
        title={`${total} homes across ${business.city}.`}
        intro="Homes for students and working bachelors across the city. Pick one to see its photos, rooms, facilities and exact location, then call to visit."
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

      <Section
        id="life"
        eyebrow="Life at Dwarkesh PG"
        title="Not a PG. A home in Vadodara."
        tone="indigo"
      >
        <LifeSection photos={lifePhotos(properties.flatMap((p) => p.gallery))} />
      </Section>

      <Section id="why" eyebrow="Why Dwarkesh PG" title="Why people choose Dwarkesh PG.">
        <WhyUs stats={publishedStats()} reasons={["Made for students and working bachelors who are new to Vadodara.", null, null]} />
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
        title="Call to book your visit."
        intro="Call to ask about rooms and prices, or to fix a time to see any of our PGs in person."
        tone="indigo"
      >
        <CallBlock phone={business.contact.phone} hours={business.contact.hours} />
      </Section>
    </>
  )
}
