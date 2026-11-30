"use client"

import { useRef } from "react"
import { ArrowRightIcon, PhoneIcon } from "lucide-react"

import { BrandMeaning, BrandValues } from "@/components/site/brand-meaning"
import { MOTION_OK, SplitText, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * The site's closing signature: "DWARKESH PG" across the full width with the tagline beneath.
 * As the footer scrolls in, the letters rise out of their masks one by one and the tagline
 * draws in, mirroring the hero. Everything is visible without JS or with reduced motion.
 */
export function FooterWordmark({
  name,
  meaning,
  tagline,
  values,
  phone,
}: {
  name: string
  meaning: string | null
  tagline: string | null
  values: string[]
  phone: string | null
}) {
  const root = useRef<HTMLDivElement>(null)
  const words = name.trim().split(/\s+/)
  const last = words.length > 1 ? words.pop() : undefined
  const first = words.join(" ")

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const split = SplitText.create("[data-fw-word]", { type: "chars", mask: "chars", aria: "none" })
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 88%", once: true } })
        tl.from(split.chars, { yPercent: 115, duration: 1.1, stagger: 0.04, ease: "expo.out" })
          .from("[data-fw-rule]", { scaleX: 0, transformOrigin: "left center", duration: 0.8, ease: "expo.inOut" }, 0.45)
          .fromTo(
            "[data-fw-tagline]",
            { clipPath: "inset(0% 100% -20% 0%)" },
            { clipPath: "inset(0% 0% -20% 0%)", duration: 1, ease: "expo.inOut", clearProps: "clipPath" },
            0.6,
          )
          .fromTo(
            "[data-fw-meaning]",
            { clipPath: "inset(0% 0% 0% 100%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut", clearProps: "clipPath" },
            0.5,
          )
          .from("[data-fw-cta]", { y: 16, autoAlpha: 0, duration: 0.8 }, 0.9)
        return () => split.revert()
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="flex flex-col gap-8">
      {/* Fills the container ("DWARKESH PG" is 9.06em wide); the meaning sits under "PG" */}
      <div className="flex w-fit max-w-full flex-col items-end gap-3">
        <p className="type-display text-[min(calc((100vw-2.5rem)/9.3),7.4rem)] lg:text-[min(calc((100vw-4rem)/9.3),7.4rem)] leading-[0.9] font-semibold tracking-[-0.03em] whitespace-nowrap">
          <span className="sr-only">{name}</span>
          <span aria-hidden>
            <span data-fw-word>{first}</span>
            {last && (
              <>
                {" "}
                <span data-fw-word className="text-sandstone">
                  {last}
                </span>
              </>
            )}
          </span>
        </p>
        {meaning && (
          <p data-fw-meaning>
            <BrandMeaning text={meaning} initialClassName="text-sandstone" className="text-xs md:text-sm" />
          </p>
        )}
      </div>
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-col gap-4">
          {tagline && (
            <p className="flex items-center gap-4">
              <span data-fw-rule aria-hidden className="h-px w-10 shrink-0 bg-sandstone md:w-14" />
              <span data-fw-tagline className="font-heading text-[clamp(1.4rem,2.4vw,2.1rem)] leading-tight font-medium italic">
                {tagline}
              </span>
            </p>
          )}
          <BrandValues values={values} className="text-muted-foreground md:pl-[4.5rem]" />
        </div>
        <a
          data-fw-cta
          href={phone ? `tel:${phone}` : "/#contact"}
          className={cn(
            "group inline-flex w-fit items-center gap-3 rounded-full border border-sandstone/60 px-6 py-3 font-medium transition-colors",
            "hover:bg-sandstone hover:text-indigo focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
          )}
        >
          <PhoneIcon className="size-4" aria-hidden />
          Call to book a visit
          <ArrowRightIcon className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </a>
      </div>
    </div>
  )
}
