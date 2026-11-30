"use client"

import { useEffect, useRef, useState } from "react"
import "photoswipe/style.css"

import { Photo } from "@/components/site/placeholder"
import { galleryCategoryLabel, type GalleryCategory, type GalleryImage } from "@/content/model"
import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

type Tile = { image?: GalleryImage; label: string; ratio: number }
/** A photo, optionally tagged with the PG it belongs to (homepage gallery filter). */
export type GalleryItem = GalleryImage & { group?: string }

/** Shapes used for the empty slots, so the mosaic already reads as a mosaic. */
const SLOT_PLAN: { category: GalleryCategory; label: string; ratio: number }[] = [
  { category: "exterior", label: "building front", ratio: 0.8 },
  { category: "room", label: "double sharing room", ratio: 1.5 },
  { category: "common", label: "common area", ratio: 1.33 },
  { category: "room", label: "single room", ratio: 1 },
  { category: "dining", label: "dining", ratio: 1.6 },
  { category: "bathroom", label: "bathroom", ratio: 0.75 },
  { category: "amenity", label: "study area", ratio: 1.33 },
  { category: "surroundings", label: "the street outside", ratio: 1.5 },
]

function rowsOf<T>(items: T[], size: number) {
  const out: T[][] = []
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size))
  return out
}

/**
 * Justified photo mosaic (idea from the reference recording, rebuilt): each row's
 * tiles grow in proportion to their aspect ratio, so photos are never letterboxed
 * and rows end flush with no sideways overflow. Real photos open in PhotoSwipe,
 * zooming out of the tile that was tapped.
 */
export function Gallery({
  images,
  galleryId,
  filterBy,
}: {
  images: GalleryItem[]
  galleryId: string
  /** Show filter buttons by photo category (inside a PG) or by PG (homepage). Hidden if only one option. */
  filterBy?: "category" | "group"
}) {
  const root = useRef<HTMLDivElement>(null)
  const chip = useRef<HTMLSpanElement>(null)
  const [filter, setFilter] = useState<string>("all")

  const keyOf = (img: GalleryItem) => (filterBy === "group" ? (img.group ?? "") : img.category)
  const options = filterBy ? [...new Set(images.map(keyOf))].filter(Boolean) : []
  const labelOf = (k: string) => (filterBy === "category" ? galleryCategoryLabel[k as GalleryCategory] : k)
  const shown = filter === "all" ? images : images.filter((img) => keyOf(img) === filter)

  const tiles: Tile[] = shown.length
    ? shown.map((img) => ({ image: img, label: img.alt, ratio: img.width / img.height }))
    : SLOT_PLAN.map((s) => ({ label: s.label, ratio: s.ratio }))
  const real = images.length > 0

  // Lightbox (only once real photos exist)
  useEffect(() => {
    if (!real || !root.current) return
    let lightbox: { destroy: () => void } | undefined
    let cancelled = false
    import("photoswipe/lightbox").then(({ default: PhotoSwipeLightbox }) => {
      if (cancelled || !root.current) return
      const lb = new PhotoSwipeLightbox({
        gallery: root.current,
        children: "a[data-pswp-width]",
        pswpModule: () => import("photoswipe"),
        bgOpacity: 0.94,
        showHideAnimationType: "zoom",
      })
      lb.init()
      lightbox = lb
    })
    return () => {
      cancelled = true
      lightbox?.destroy()
    }
  }, [real])

  // Tiles wipe in as each row enters; desktop "View" chip follows the cursor
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>("[data-row]", root.current).forEach((row) => {
          gsap.from(row.children, {
            clipPath: "inset(100% 0% 0% 0%)",
            duration: 1.1,
            ease: "expo.inOut",
            stagger: 0.08,
            scrollTrigger: { trigger: row, start: "top 88%", once: true },
          })
        })
      })
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        if (!real || !chip.current || !root.current) return
        gsap.set(chip.current, { xPercent: -50, yPercent: -50 })
        const xTo = gsap.quickTo(chip.current, "x", { duration: 0.35, ease: "power3" })
        const yTo = gsap.quickTo(chip.current, "y", { duration: 0.35, ease: "power3" })
        const move = (e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect()
          xTo(e.clientX - r.left)
          yTo(e.clientY - r.top)
        }
        const show = () => gsap.to(chip.current, { scale: 1, autoAlpha: 1, duration: 0.25 })
        const hide = () => gsap.to(chip.current, { scale: 0.6, autoAlpha: 0, duration: 0.2 })
        root.current.addEventListener("pointermove", move)
        root.current.addEventListener("pointerenter", show)
        root.current.addEventListener("pointerleave", hide)
        return () => {
          root.current?.removeEventListener("pointermove", move)
          root.current?.removeEventListener("pointerenter", show)
          root.current?.removeEventListener("pointerleave", hide)
        }
      })
    },
    { scope: root, dependencies: [real] },
  )

  // 3 per row on wide screens; CSS turns rows into 2-up on phones
  const rows = rowsOf(tiles, 3)

  return (
    <div className="flex flex-col gap-6">
      {options.length > 1 && (
        <div role="group" aria-label="Filter photos" className="flex flex-wrap gap-2">
          {["all", ...options].map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={filter === k}
              onClick={() => setFilter(k)}
              className={cn(
                "min-h-11 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                filter === k
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-foreground hover:border-foreground",
              )}
            >
              {k === "all" ? `All (${images.length})` : `${labelOf(k)} (${images.filter((i) => keyOf(i) === k).length})`}
            </button>
          ))}
        </div>
      )}
      <div ref={root} id={galleryId} className="relative flex flex-col gap-2 md:gap-3">
        {rows.map((row, ri) => (
          <div key={ri} data-row="" className="flex flex-wrap gap-2 md:flex-nowrap md:gap-3">
            {row.map((t, i) => {
              const style = { flexGrow: t.ratio, flexBasis: 0, aspectRatio: String(t.ratio) }
              const tileClass = "group relative min-w-[calc(50%-0.25rem)] overflow-hidden rounded-sm bg-secondary md:min-w-0"
              return t.image ? (
                <a
                  key={t.image.src}
                  href={t.image.src}
                  data-pswp-width={t.image.width}
                  data-pswp-height={t.image.height}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    tileClass,
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                  )}
                  style={style}
                >
                  <Photo
                    image={t.image}
                    label={t.label}
                    sizes="(min-width: 768px) 33vw, 50vw"
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04]"
                  />
                  <span className="absolute bottom-2 left-2 rounded-sm bg-background/90 px-2 py-0.5 text-xs text-foreground opacity-0 transition-opacity group-focus-visible:opacity-100">
                    {galleryCategoryLabel[t.image.category]}
                  </span>
                </a>
              ) : (
                <div key={i} className={tileClass} style={style}>
                  <Photo label={t.label} />
                </div>
              )
            })}
          </div>
        ))}
        {real && (
          <span
            ref={chip}
            aria-hidden
            className="pointer-events-none absolute top-0 left-0 z-20 scale-50 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground opacity-0"
          >
            View
          </span>
        )}
      </div>
    </div>
  )
}
