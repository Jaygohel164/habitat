"use client"

import { useRef } from "react"
import Link from "next/link"
import { ArrowDownIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { BrandMeaning, BrandValues } from "@/components/site/brand-meaning"
import { Photo } from "@/components/site/placeholder"
import { buttonVariants } from "@/components/ui/button"
import type { GalleryImage } from "@/content/model"
import { MOTION_OK, SplitText, gsap, useGSAP } from "@/lib/gsap"
import { countWord } from "@/lib/words"
import { cn } from "@/lib/utils"

/** A photo taped into the notebook, with a short handwritten label (real facts only). */
export type HeroPhoto = { image?: GalleryImage; note: string }

/**
 * Notebook hero: DWARKESH PG written across the page, the tagline in handwriting, and two
 * real room photos taped in like polaroids. On load the letters rise, the tagline writes
 * itself in and the photos drop onto the page; while scrolling they drift apart gently.
 */
export function Hero({
  name,
  meaning,
  tagline,
  values,
  count,
  city,
  photos,
  phone,
}: {
  /** The wordmark, e.g. "Dwarkesh PG" */
  name: string
  /** What the initials stand for, e.g. "Permanent Goodvibes", shown beside "PG" */
  meaning: string | null
  /** One handwritten line under the wordmark */
  tagline: string | null
  /** e.g. Comfort · Care · Community */
  values: string[]
  /** How many PGs the business runs */
  count: number
  city: string
  /** Up to two photos; the first is the big one */
  photos: HeroPhoto[]
  /** Visits are booked by phone; without a number the button goes to the Contact section */
  phone: string | null
}) {
  const root = useRef<HTMLElement>(null)
  // "Dwarkesh PG" → "Dwarkesh" + "PG"
  const words = name.trim().split(/\s+/)
  const last = words.length > 1 ? words.pop() : undefined
  const first = words.join(" ")
  const [big, small] = photos

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        // Letters rise out of their masks; masks come off when they land (no clipped tops at rest)
        const split = SplitText.create("[data-hero-word]", { type: "chars", mask: "chars", aria: "none" })
        const tl = gsap.timeline({ delay: 0.15, onComplete: () => split.revert() })
        tl.from(split.chars, { yPercent: 115, duration: 1.1, stagger: 0.04, ease: "expo.out" })
          .fromTo(
            "[data-hero-meaning]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut", clearProps: "clipPath" },
            0.5,
          )
          // the tagline writes itself in, left to right, like a pen
          .fromTo(
            "[data-hero-tagline]",
            { clipPath: "inset(-20% 100% -30% 0%)" },
            { clipPath: "inset(-20% 0% -30% 0%)", duration: 1.3, ease: "power1.inOut", clearProps: "clipPath" },
            0.7,
          )
          // photos drop onto the page and settle at their tilt
          .from(
            "[data-polaroid]",
            { y: -60, rotate: "+=10", scale: 1.08, autoAlpha: 0, duration: 1, stagger: 0.18, ease: "back.out(1.6)" },
            0.45,
          )
          .from("[data-hero-fade]", { y: 20, autoAlpha: 0, duration: 0.9, stagger: 0.08 }, 1)

        // while scrolling, the two photos drift apart a little
        gsap.to("[data-drift='slow']", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
        gsap.to("[data-drift='fast']", {
          yPercent: -22,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        })
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative isolate overflow-hidden">
      {/* the notebook's red margin line */}
      <span
        aria-hidden
        className="absolute inset-y-0 left-[max(0.75rem,calc((100vw-72rem)/2-0.25rem))] hidden w-px bg-margin/70 md:block"
      />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 pt-10 pb-16 sm:px-6 md:gap-14 md:pt-16 md:pb-24 lg:px-8">
        <div className="flex flex-col gap-5">
          <p data-hero-fade className="flex items-center gap-2 text-sm font-medium tracking-wide text-primary">
            <MapPinIcon className="size-4" aria-hidden />
            {city}, Gujarat · {count} locations
          </p>
          {/* Phones: two lines (DWARKESH / PG). Desktop: one line across the page.
              Sizes come from the width so the name never wraps or spills. */}
          <h1
            id="hero-title"
            aria-label={meaning ? `${name}: ${meaning}` : name}
            className="wordmark flex flex-col text-[min(calc((100vw-2rem)/7.4),4.8rem)] leading-[0.92] font-semibold tracking-[-0.03em] whitespace-nowrap md:flex-row md:items-end md:gap-[0.28em] md:text-[calc((min(100vw,72rem)-4rem-9rem)/9.6)]"
          >
            <span data-hero-word className="block">
              {first}
            </span>
            {last && " "}
            {last && (
              <span className="flex items-end gap-4">
                <span data-hero-word className="block text-primary">
                  {last}
                </span>{" "}
                {/* PG = Permanent Goodvibes: the initials light up */}
                {meaning && (
                  <span data-hero-meaning className="mb-[0.14em] block">
                    <BrandMeaning text={meaning} stacked className="text-xs leading-snug text-foreground md:text-sm" />
                  </span>
                )}
              </span>
            )}
          </h1>
        </div>

        {/* Phones: tagline, then the photos (a real room on the first screen), then the rest */}
        <div className="grid gap-7 md:grid-cols-12 md:items-start md:gap-10">
          <div className="contents md:col-span-6 md:flex md:flex-col md:gap-7 md:pt-6">
            {tagline && (
              <p
                data-hero-tagline
                className="order-1 md:order-none font-hand text-[clamp(1.9rem,3.4vw,2.9rem)] leading-[1.15] font-bold text-primary"
              >
                {tagline}
              </p>
            )}
            <div data-hero-fade className="order-3 md:order-none">
              <BrandValues values={values} className="text-muted-foreground" />
            </div>
            <p data-hero-fade className="order-3 max-w-md text-lg text-muted-foreground md:order-none">
              For students and working bachelors new to the city: {countWord(count)} Dwarkesh PG locations where you can live in
              comfort. See each PG&apos;s photos, rooms and location, then call to book a visit.
            </p>
            <div data-hero-fade className="order-3 flex flex-col gap-3 sm:flex-row md:order-none">
              {/* On phones the fixed call bar is always there, so the hero doesn't repeat it */}
              <a
                href={phone ? `tel:${phone}` : "/#contact"}
                className={cn(buttonVariants({ size: "lg" }), "hidden md:inline-flex")}
              >
                <PhoneIcon data-icon="inline-start" aria-hidden />
                Call to book a visit
              </a>
              <Link href="/#our-pgs" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group/a bg-card")}>
                Explore our PGs
                <ArrowDownIcon className="transition-transform group-hover/a:translate-y-0.5" aria-hidden />
              </Link>
            </div>
          </div>

          {/* Two photos taped into the notebook */}
          <div className="relative order-2 mx-auto w-full max-w-md pb-14 md:order-none md:col-span-6 md:max-w-none md:pb-24 md:pl-10">
            {big && (
              <div data-drift="slow">
                <figure data-polaroid="" className="polaroid relative w-[84%] -rotate-2">
                  <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-3" />
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <Photo image={big.image} label={big.note} priority sizes="(min-width: 768px) 40vw, 85vw" />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-2 pl-4 text-left font-hand text-lg text-primary">
                    {big.note}
                  </figcaption>
                </figure>
              </div>
            )}
            {small && (
              <div data-drift="fast" className="absolute right-0 bottom-0 w-[52%]">
                <figure data-polaroid="" className="polaroid relative rotate-3">
                  <Tape className="-top-3 right-6 rotate-6" />
                  <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                    <Photo image={small.image} label={small.note} sizes="(min-width: 768px) 22vw, 45vw" />
                  </div>
                  <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-base text-primary">
                    {small.note}
                  </figcaption>
                </figure>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

/** A strip of highlighter-yellow tape holding a photo to the page. */
function Tape({ className }: { className?: string }) {
  return <span aria-hidden className={cn("absolute z-10 h-6 w-20 bg-highlight/75 shadow-sm", className)} />
}
