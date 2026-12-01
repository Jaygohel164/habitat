"use client"

import { useRef } from "react"

import { Photo } from "@/components/site/placeholder"
import type { GalleryImage } from "@/content/model"
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

const tilt = ["-rotate-2", "rotate-2", "-rotate-1", "rotate-3"]

/**
 * Photos taped into the notebook like polaroids, each with a short handwritten label.
 * The strip slides sideways a little as the page scrolls past it; a photo straightens and
 * lifts when hovered. Without motion it simply rests.
 */
export function PhotoStrip({ photos, labels }: { photos: (GalleryImage | undefined)[]; labels: string[] }) {
  const strip = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          strip.current,
          { xPercent: 4 },
          { xPercent: -4, ease: "none", scrollTrigger: { trigger: strip.current, start: "top bottom", end: "bottom top", scrub: true } }
        )
      })
    },
    { scope: strip }
  )
  return (
    <div className="-mx-4 overflow-hidden px-4 py-6 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      <div ref={strip} className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-6">
        {photos.map((img, i) => (
          <figure
            key={i}
            className={cn(
              "polaroid relative transition-transform duration-500 hover:z-10 hover:-translate-y-1 hover:rotate-0",
              tilt[i % tilt.length]
            )}
          >
            <span aria-hidden className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 -rotate-2 bg-highlight/75 shadow-sm" />
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              <Photo image={img} label={labels[i] ?? "photo"} sizes="(min-width: 768px) 25vw, 50vw" />
            </div>
            <figcaption className="absolute inset-x-0 bottom-2 text-center font-hand text-lg text-primary">{labels[i]}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
