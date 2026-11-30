import Link from "next/link"
import { ArrowRightIcon, MapPinIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { EnquiryForm } from "@/components/site/enquiry-form"
import { PhotoSlot, Placeholder } from "@/components/site/placeholder"
import { FaqList, IncludedList, PriceTable, Section, WalkTo } from "@/components/site/sections"
import { amenities, faqs, nearby, sharingTypes, site } from "@/content/site"
import { cn } from "@/lib/utils"

export default function HomePage() {
  const lowest = sharingTypes
    .map((s) => s.rentPerMonth)
    .filter((n): n is number => n != null)
    .sort((a, b) => a - b)[0]

  return (
    <>
      {/* 1. Hero: what it is, for whom, one hard fact, one action */}
      <section className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-20 sm:px-6 md:grid-cols-[1.1fr_1fr] md:items-center md:pt-16 md:pb-28 lg:px-8">
        <div className="flex flex-col gap-6">
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPinIcon className="size-4" aria-hidden />
            {site.area && site.city ? `${site.area}, ${site.city}` : <Placeholder>Area, City</Placeholder>}
          </p>
          <h1 className="text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
            PG rooms in {site.area ?? <Placeholder className="align-middle text-[0.6em]">Area</Placeholder>}, with prices
            listed upfront.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            {site.audience ? (
              `For ${site.audience}.`
            ) : (
              <Placeholder>Who it&apos;s for: students / working professionals; boys / girls / co-living</Placeholder>
            )}{" "}
            Rooms from{" "}
            {lowest ? <strong className="font-medium text-foreground">₹{lowest.toLocaleString("en-IN")}/month</strong> : <Placeholder>₹ price</Placeholder>}
            . Everything included is listed below.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="#enquire" className={buttonVariants({ size: "lg" })}>
              Book a visit
            </Link>
            <Link href="#rooms" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group/arrow")}>
              See rooms & prices
              <ArrowRightIcon className="transition-transform group-hover/arrow:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
        <PhotoSlot label="front of the building or best room, in daylight" ratio="4/5" className="md:max-h-[640px]" />
      </section>

      {/* 2. Rooms & prices */}
      <Section
        id="rooms"
        eyebrow="Rooms & prices"
        title="Pick the room that fits your budget."
        intro="Monthly rent and deposit for each sharing type, with no surprises later."
        className="bg-secondary/50"
      >
        <PriceTable rows={sharingTypes} />
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {sharingTypes.map((s) => (
            <PhotoSlot key={s.id} label={s.label.toLowerCase()} ratio="3/2" />
          ))}
        </div>
      </Section>

      {/* 3. What's included */}
      <Section
        id="included"
        eyebrow="What's included"
        title="Know exactly what your rent covers."
        intro="Every facility is listed as included, extra, or not offered. Ask us about anything missing."
      >
        <IncludedList items={amenities} />
      </Section>

      {/* 4. The place: photo-led */}
      <Section id="gallery" eyebrow="The place" title="See it before you visit." className="bg-secondary/50">
        <div className="grid gap-4 md:grid-cols-3 md:grid-rows-2">
          <PhotoSlot label="common area" ratio="4/3" className="md:col-span-2 md:row-span-2 md:aspect-auto md:h-full" />
          <PhotoSlot label="dining / kitchen" ratio="4/3" />
          <PhotoSlot label="bathroom" ratio="4/3" />
        </div>
      </Section>

      {/* 5. Location */}
      <Section
        id="location"
        eyebrow="Location"
        title="Close to where your day happens."
        intro="Travel times from the door to the places you go every day."
      >
        <WalkTo places={nearby} />
        <Placeholder inline={false} className="mt-6">
          Map embed goes here once the exact address is confirmed.
        </Placeholder>
      </Section>

      {/* 6. FAQ */}
      <Section id="faq" eyebrow="FAQ" title="Questions people ask before moving in." className="bg-secondary/50">
        <FaqList items={faqs} />
      </Section>

      {/* 7. Enquiry close */}
      <Section
        id="enquire"
        eyebrow="Book a visit"
        title="Come and see the room first."
        intro="Leave your number and we'll call back to fix a visit time. No payment needed to enquire."
      >
        <div className="max-w-3xl">
          <EnquiryForm />
        </div>
      </Section>
    </>
  )
}
