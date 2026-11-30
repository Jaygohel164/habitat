import { Reveal } from "@/components/motion/reveal"
import { CityMap } from "@/components/site/city-map"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { Gallery } from "@/components/site/gallery"
import { Hero } from "@/components/site/hero"
import {
  DayHere,
  Facilities,
  FaqList,
  LocationGrid,
  PriceTable,
  Reviews,
  Section,
  WhyUs,
} from "@/components/site/sections"
import {
  coverImage,
  faqs,
  getBusiness,
  getProperties,
  mapLocations,
  propertyDisplayName,
  publishedStats,
  testimonials,
  whatsappHref,
} from "@/lib/content"

export default function HomePage() {
  const business = getBusiness()
  const properties = getProperties()
  const primary = properties[0]
  const single = properties.length === 1

  return (
    <>
      <Hero
        city={business.city}
        cover={primary ? coverImage(primary) : undefined}
        coverLabel="building front or best room, in daylight"
        whatsappHref={business.contact.whatsapp ? whatsappHref(business.contact.whatsapp, `Hi, I'm looking for a PG room at ${business.name}.`) : null}
      />

      <Section
        id="locations"
        eyebrow="Our locations"
        title={single ? "Your Dwarkesh PG in Vadodara." : `${properties.length} Dwarkesh PG locations across Vadodara.`}
        intro="Pick a location to see its rooms, prices, photos, food and directions."
      >
        <LocationGrid properties={properties} />
      </Section>

      <Section
        id="map"
        eyebrow="Find us"
        title={`${properties.length} Dwarkesh PG ${properties.length === 1 ? "home" : "homes"} across ${business.city}.`}
        intro="Tap a pin or a name to see that PG, then get directions straight to its door."
        tone="band"
      >
        <CityMap locations={mapLocations()} />
      </Section>

      {primary && single && (
        <Section
          id="rooms"
          eyebrow="Rooms & prices"
          title="Every room type, priced in the open."
          intro={single ? "Monthly rent and deposit for each sharing type, listed upfront." : `Prices at ${propertyDisplayName(primary)}. Each location lists its own.`}
          tone="band"
        >
          <PriceTable rows={primary.roomTypes} />
        </Section>
      )}

      <Section
        id="why"
        eyebrow="Why Dwarkesh PG"
        title="Why people choose Dwarkesh PG."
        tone="indigo"
      >
        <WhyUs stats={publishedStats()} reasons={[null, null, null]} />
      </Section>

      {primary && (
        <Section id="gallery" eyebrow="Photos" title="See every corner before you visit." intro="Real photos of our rooms and spaces. Tap any photo to view it full screen.">
          <Gallery images={properties.flatMap((p) => p.gallery)} galleryId="home-gallery" />
        </Section>
      )}

      {primary && single && (
        <Section id="facilities" eyebrow="Facilities" title="What your rent covers, and what it doesn't." tone="band">
          <Facilities property={primary} />
        </Section>
      )}

      {primary && single && (
        <Section id="day" eyebrow="A day here" title="How a day at Dwarkesh PG runs.">
          <DayHere schedule={primary.schedule} />
        </Section>
      )}


      {testimonials.length > 0 && (
        <Section id="reviews" eyebrow="Reviews" title="What residents say.">
          <Reviews items={testimonials} googleUrl={business.social.googleReviews} />
        </Section>
      )}

      <Section id="faq" eyebrow="FAQ" title="Questions people ask before moving in.">
        <FaqList items={faqs} />
      </Section>

      <Section
        id="enquire"
        eyebrow="Book a visit"
        title="Come and see your room first."
        intro="Leave your number and we'll call or WhatsApp to fix a visit time. Enquiring is free."
        tone="indigo"
      >
        <Reveal>
          <div data-reveal="" className="max-w-3xl text-foreground [&_form]:bg-card">
            <EnquiryForm
              roomTypes={primary?.roomTypes ?? []}
              locations={properties.map((p) => ({ id: p.slug, label: p.name ?? p.label }))}
            />
          </div>
        </Reveal>
      </Section>
    </>
  )
}
