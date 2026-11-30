"use client"

import { useRef } from "react"
import Link from "next/link"
import { ArrowDownIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { LatticeReveal } from "@/components/brand/jaali"
import { BrandMeaning, BrandValues } from "@/components/site/brand-meaning"
import { Photo } from "@/components/site/placeholder"
import { buttonVariants } from "@/components/ui/button"
import type { GalleryImage } from "@/content/model"
import { DESKTOP_MOTION, MOTION_OK, SplitText, gsap, useGSAP } from "@/lib/gsap"
import { countWord } from "@/lib/words"
import { cn } from "@/lib/utils"

/**
 * Cinematic hero. Desktop: the arched photo is a clip-path window onto a full-bleed
 * image; scrolling pins the hero and opens the arch to the full screen while the
 * headline steps aside and a second line arrives. Phones: the arch sits under the
 * copy with the lattice reveal, no pinning.
 */
export function Hero({
  name,
  meaning,
  tagline,
  values,
  count,
  city,
  cover,
  coverLabel,
  phone,
}: {
  /** The wordmark, e.g. "Dwarkesh PG": shown huge, its last word on its own line */
  name: string
  /** What the initials stand for, e.g. "Permanent Goodvibes", shown beside "PG" */
  meaning: string | null
  /** One line under the wordmark */
  tagline: string | null
  /** e.g. Comfort · Care · Community */
  values: string[]
  /** How many PGs the business runs */
  count: number
  city: string
  cover?: GalleryImage
  coverLabel: string
  /** Visits are booked by phone; without a number the button goes to the Contact section */
  phone: string | null
}) {
  const root = useRef<HTMLElement>(null)
  // "Dwarkesh PG" → "Dwarkesh" / "PG"
  const words = name.trim().split(/\s+/)
  const last = words.length > 1 ? words.pop() : undefined
  const first = words.join(" ")

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        // Wordmark: letters rise out of their own masks; the tagline then draws in from the left
        const split = SplitText.create("[data-hero-word]", { type: "chars", mask: "chars", aria: "none" })
        // Masks come off once the letters land, so tall glyphs are never clipped at rest
        const tl = gsap.timeline({ delay: 0.15, onComplete: () => split.revert() })
        tl.from(split.chars, { yPercent: 115, duration: 1.1, stagger: 0.045, ease: "expo.out" })
          .from("[data-hero-rule]", { scaleX: 0, transformOrigin: "left center", duration: 0.8, ease: "expo.inOut" }, 0.55)
          .fromTo(
            "[data-hero-tagline]",
            { clipPath: "inset(0% 100% -20% 0%)" },
            { clipPath: "inset(0% 0% -20% 0%)", duration: 1, ease: "expo.inOut", clearProps: "clipPath" },
            0.7,
          )
          .fromTo(
            "[data-hero-meaning]",
            { clipPath: "inset(0% 100% 0% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut", clearProps: "clipPath" },
            0.5,
          )
          .from("[data-hero-fade]", { y: 24, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.9)
        return () => split.revert()
      })

      // Phones: the hero photo settles from a slight zoom as it scrolls past
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => {
        gsap.fromTo(
          "[data-hero-mobile-zoom]",
          { scale: 1.18, yPercent: -4 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: "[data-hero-mobile-photo]", start: "top bottom", end: "bottom top", scrub: true },
          },
        )
      })

      mm.add(DESKTOP_MOTION, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "+=110%", scrub: 0.6, pin: true },
        })
        tl.fromTo(
          "[data-hero-window]",
          { clipPath: "inset(13% 5% 0% 50% round 22vw 22vw 0vw 0vw)" },
          { clipPath: "inset(0% 0% 0% 0% round 0vw 0vw 0vw 0vw)" },
        )
          .to("[data-hero-copy]", { xPercent: -12, autoAlpha: 0 }, 0)
          .fromTo("[data-hero-shade]", { opacity: 0 }, { opacity: 1 }, 0.35)
          .fromTo("[data-hero-second]", { yPercent: 40, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1 }, 0.55)
          .fromTo("[data-hero-photo]", { scale: 1.12 }, { scale: 1 }, 0)
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-labelledby="hero-title" className="relative isolate overflow-hidden md:h-svh md:min-h-[640px]">
      {/* Desktop: full-bleed photo shown through an arch-shaped window */}
      <div data-hero-window className="absolute inset-0 hidden [clip-path:inset(13%_5%_0%_50%_round_22vw_22vw_0vw_0vw)] md:block">
        <div data-hero-photo className="absolute inset-0">
          <Photo image={cover} label={coverLabel} priority sizes="100vw" />
        </div>
        <div
          data-hero-shade
          className="absolute inset-0 bg-gradient-to-t from-indigo/85 via-indigo/30 to-transparent opacity-0"
        />
        <div className="absolute inset-y-0 right-[5%] left-[50%] top-[13%]">
          <LatticeReveal cols={7} rows={9} />
        </div>
        <p
          data-hero-second
          className="type-display absolute right-0 bottom-0 left-0 mx-auto max-w-6xl px-8 pb-16 text-4xl text-[#f3eee4] opacity-0 lg:text-5xl"
        >
          Every room photographed.
          <br />
          Every price listed.
        </p>
      </div>

      <div className="relative mx-auto grid max-w-6xl px-4 pt-10 pb-14 sm:px-6 md:h-full md:items-center md:pt-0 md:pb-0 lg:px-8">
        <div data-hero-copy className="flex max-w-xl flex-col gap-7 md:max-w-[44%]">
          <p data-hero-fade className="flex items-center gap-2 text-sm font-medium tracking-wide text-primary-active">
            <MapPinIcon className="size-4" aria-hidden />
            {city}, Gujarat · {count} locations
          </p>
          <div className="flex flex-col gap-5">
            {/* The label keeps the name whole for screen readers once the letters are split;
                the text itself reads "Dwarkesh PG" for search engines.
                Sized from the column width so "DWARKESH" (7.1em wide) always fits on one line. */}
            <h1
              id="hero-title"
              aria-label={meaning ? `${name}: ${meaning}` : name}
              className="flex flex-col text-[min(calc((100vw-2rem)/7.4),4.8rem)] leading-[0.92] font-semibold tracking-[-0.03em] whitespace-nowrap md:text-[calc((min(100vw,72rem)-4rem)*0.44/7.4)]"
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
            {tagline && (
              <p className="flex items-center gap-4">
                <span data-hero-rule aria-hidden className="h-px w-10 shrink-0 bg-primary md:w-14" />
                <span
                  data-hero-tagline
                  className="font-heading text-[clamp(1.3rem,2.2vw,2.1rem)] leading-tight font-medium text-foreground italic"
                >
                  {tagline}
                </span>
              </p>
            )}
            <div data-hero-fade>
              <BrandValues values={values} className="text-muted-foreground" />
            </div>
          </div>
          {/* Phones: the arch sits right under the name, so a real room is on the first screen;
              it settles from a slight zoom as you scroll (the phone version of the desktop opening) */}
          <div data-hero-mobile-photo className="arch relative -mx-1 aspect-[5/4] overflow-hidden md:hidden">
            <div data-hero-mobile-zoom className="absolute inset-0">
              <Photo image={cover} label={coverLabel} priority sizes="100vw" />
            </div>
            <LatticeReveal cols={6} rows={5} />
          </div>
          <p data-hero-fade className="max-w-md text-lg text-muted-foreground">
            For students and working bachelors new to the city: {countWord(count)} Dwarkesh PG locations where you can live in
            comfort. See each PG&apos;s photos, rooms and location, then call to book a visit.
          </p>
          <div data-hero-fade className="flex flex-col gap-3 sm:flex-row">
            {/* On phones the fixed call bar is always there, so the hero doesn't repeat it */}
            <a
              href={phone ? `tel:${phone}` : "/#contact"}
              className={cn(buttonVariants({ size: "lg" }), "hidden md:inline-flex")}
            >
              <PhoneIcon data-icon="inline-start" aria-hidden />
              Call to book a visit
            </a>
            <Link href="/#our-pgs" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "group/a")}>
              Explore our PGs
              <ArrowDownIcon className="transition-transform group-hover/a:translate-y-0.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
