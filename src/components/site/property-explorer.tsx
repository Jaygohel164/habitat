"use client"

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import { ArrowDownIcon } from "lucide-react"

import { Photo, Placeholder } from "@/components/site/placeholder"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { PropertySummary } from "@/lib/content"
import { MOTION_OK, ScrollTrigger, gsap } from "@/lib/gsap"
import { OPEN_PG_EVENT, scrollToEl } from "@/lib/scroll"
import { cn } from "@/lib/utils"

const genderLabel = { boys: "Boys", girls: "Girls", "co-living": "Co-living" } as const

/**
 * "Our PGs": an editorial index of all five PGs plus one expandable showcase per PG.
 *
 * - Explore details (any [data-open-pg] link on the page) opens that PG in place: only one
 *   at a time, the page glides to it, the showcase expands and its content staggers in,
 *   focus moves to its heading, and the URL becomes /#pg-N (shareable; Back closes it).
 * - Close details ([data-close-pg]), Esc or Back collapses it and returns to its row.
 * - All showcases are in the HTML (hidden until opened), so search engines and Ctrl+F see
 *   every PG; without JavaScript, the links still open a PG through :target.
 */
export function PropertyExplorer({
  summaries,
  showcases,
}: {
  summaries: PropertySummary[]
  showcases: { slug: string; node: React.ReactNode }[]
}) {
  const [open, setOpen] = useState<string | null>(null)
  const [preview, setPreview] = useState<string>(summaries.find((s) => s.openable)?.slug ?? summaries[0]?.slug ?? "")
  const openRef = useRef<string | null>(null)
  useLayoutEffect(() => {
    openRef.current = open
  }, [open])
  const animateOpen = useRef<{ slug: string; scroll: boolean } | null>(null)
  const closing = useRef(false)

  const byslug = useCallback((slug: string) => summaries.find((s) => s.slug === slug), [summaries])

  const openPg = useCallback(
    (slug: string, { push = true, scroll = true } = {}) => {
      const s = byslug(slug)
      if (!s?.openable) return
      if (openRef.current === slug) {
        const el = document.getElementById(slug)
        if (el && scroll) scrollToEl(el, { offset: 16 })
        return
      }
      animateOpen.current = { slug, scroll }
      setOpen(slug)
      setPreview(slug)
      if (push) history.pushState({ pg: slug }, "", `#${slug}`)
    },
    [byslug]
  )

  const closePg = useCallback(({ push = true } = {}) => {
    const slug = openRef.current
    if (!slug || closing.current) return
    const el = document.getElementById(slug)
    const done = () => {
      closing.current = false
      setOpen(null)
      if (push) history.replaceState(null, "", location.pathname + location.search)
      const row = document.querySelector<HTMLElement>(`[data-row-for="${slug}"]`)
      if (row) {
        scrollToEl(row, { offset: 120 })
        row.querySelector<HTMLElement>("[data-open-pg]")?.focus({ preventScroll: true })
      }
      requestAnimationFrame(() => ScrollTrigger.refresh())
    }
    if (el && window.matchMedia(MOTION_OK).matches) {
      closing.current = true
      gsap.to(el, { height: 0, opacity: 0, duration: 0.6, ease: "expo.inOut", onComplete: () => {
        gsap.set(el, { clearProps: "height,opacity" })
        done()
      } })
    } else done()
  }, [])

  // Animate a showcase right after it becomes visible
  useLayoutEffect(() => {
    const job = animateOpen.current
    if (!job || job.slug !== open) return
    animateOpen.current = null
    const el = document.getElementById(job.slug)
    if (!el) return
    const motion = window.matchMedia(MOTION_OK).matches
    if (job.scroll) scrollToEl(el, { offset: 16, immediate: !motion })
    if (motion) {
      // opacity (not visibility) so the heading can take focus straight away
      gsap.fromTo(el, { height: 0, opacity: 0 }, {
        height: "auto",
        opacity: 1,
        duration: 0.9,
        ease: "expo.inOut",
        onComplete: () => {
          gsap.set(el, { clearProps: "height,opacity" })
          ScrollTrigger.refresh()
        },
      })
      gsap.from(el.querySelectorAll("[data-stagger]"), { y: 48, opacity: 0, duration: 0.9, stagger: 0.08, delay: 0.35, ease: "power3.out" })
      gsap.from(el.querySelector("[data-showcase-cover]"), { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, delay: 0.3, ease: "expo.inOut" })
    } else {
      ScrollTrigger.refresh()
    }
    el.querySelector<HTMLElement>(`#${CSS.escape(job.slug)}-title`)?.focus({ preventScroll: true })
  }, [open])

  // Page-wide links: [data-open-pg] opens a PG, [data-close-pg] closes (capture: before Lenis anchors)
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return
      const t = (e.target as Element).closest?.("[data-open-pg],[data-close-pg]")
      if (!t) return
      e.preventDefault()
      e.stopPropagation()
      const slug = t.getAttribute("data-open-pg")
      if (slug) openPg(slug)
      else closePg()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !openRef.current) return
      const el = document.getElementById(openRef.current)
      if (el && el.contains(document.activeElement)) closePg()
    }
    const onPop = () => {
      const h = decodeURIComponent(location.hash.slice(1))
      if (byslug(h)?.openable) return openPg(h, { push: false })
      // A link inside the open PG (e.g. #pg-1-photos) keeps it open; Back to no PG closes it
      const target = h ? document.getElementById(h) : null
      const inside = target && openRef.current && document.getElementById(openRef.current)?.contains(target)
      if (openRef.current && !inside) closePg({ push: false })
    }
    // From the header's "Our PGs" menu: open the PG, or glide to its row if it has no details yet
    const onRequest = (e: Event) => {
      const slug = (e as CustomEvent<string>).detail
      if (byslug(slug)?.openable) return openPg(slug)
      const row = document.querySelector(`[data-row-for="${slug}"]`)
      if (row) scrollToEl(row, { offset: 120 })
    }
    window.addEventListener("click", onClick, true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("popstate", onPop)
    window.addEventListener(OPEN_PG_EVENT, onRequest)
    // Deep link: /#pg-2 opens PG 2 on load
    const h = decodeURIComponent(location.hash.slice(1))
    if (byslug(h)?.openable) openPg(h, { push: false })
    return () => {
      window.removeEventListener("click", onClick, true)
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("popstate", onPop)
      window.removeEventListener(OPEN_PG_EVENT, onRequest)
    }
  }, [openPg, closePg, byslug])

  const current = byslug(preview)

  return (
    <div className="flex flex-col">
      <div className="grid gap-10 md:grid-cols-12 md:gap-14">
        {/* Large photo that follows the hovered / focused PG (desktop) */}
        <div className="hidden md:col-span-5 md:block">
          <div className="sticky top-24">
            <div className="arch relative aspect-[4/5] overflow-hidden bg-secondary">
              {summaries.map((s) => (
                <div
                  key={s.slug}
                  aria-hidden={s.slug !== preview}
                  className={cn(
                    "absolute inset-0 transition-[clip-path,opacity] duration-700 ease-[cubic-bezier(.65,0,.35,1)]",
                    s.slug === preview ? "opacity-100 [clip-path:inset(0%_0%_0%_0%)]" : "opacity-0 [clip-path:inset(0%_0%_100%_0%)]"
                  )}
                >
                  <Photo image={s.cover ?? undefined} label={`${s.name}: photo coming soon`} sizes="40vw" />
                </div>
              ))}
            </div>
            {current && (
              <p className="mt-4 text-sm text-muted-foreground" aria-hidden>
                {current.label}
                {current.name !== current.label ? ` · ${current.name}` : ""}
                {current.photoCount ? ` · ${current.photoCount} photos` : ""}
              </p>
            )}
          </div>
        </div>

        {/* The index */}
        <ol className="flex flex-col border-t border-border md:col-span-7">
          {summaries.map((s) => {
            const isOpen = open === s.slug
            return (
              <li
                key={s.slug}
                data-row-for={s.slug}
                // Only PGs with a photo take over the big picture; others keep the last real one
                onMouseEnter={() => s.cover && setPreview(s.slug)}
                onFocusCapture={() => s.cover && setPreview(s.slug)}
                className={cn(
                  "group relative grid gap-5 border-b border-border py-8 pl-6 transition-colors md:py-10 md:pl-8",
                  isOpen && "bg-card"
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-0 bottom-0 left-0 w-0.5 origin-top bg-primary transition-transform duration-500",
                    isOpen || s.slug === preview ? "scale-y-100" : "scale-y-0"
                  )}
                />
                {/* phone: a row carries its own photo once it has one (no screen-high placeholders) */}
                {s.cover && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-secondary md:hidden">
                    <Photo image={s.cover} label={s.name} sizes="100vw" />
                  </div>
                )}
                <div className="flex flex-col gap-4">
                  <div>
                    {s.name !== s.label && <p className="mb-2 text-sm font-medium tracking-wide text-primary-active">{s.label}</p>}
                    <h3 className="text-[clamp(1.75rem,3.2vw,2.6rem)] leading-none">{s.name}</h3>
                    <p className="mt-2 text-muted-foreground">
                      {s.area && s.area !== s.name ? `${s.area}, Vadodara` : s.openable ? "Vadodara, Gujarat" : "Details coming soon"}
                    </p>
                  </div>
                  {s.openable && (
                    <>
                      <p className="max-w-xl text-lg">
                        {s.shortIntro ?? <Placeholder>One or two lines about this PG, from the owner</Placeholder>}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 text-sm">
                        {s.gender ? <Badge variant="secondary">{genderLabel[s.gender]}</Badge> : <Placeholder>Boys / girls</Placeholder>}
                        {s.rentFrom != null ? (
                          <span className="tabular-nums">from ₹{s.rentFrom.toLocaleString("en-IN")}/month</span>
                        ) : (
                          <Placeholder>from ₹ rent</Placeholder>
                        )}
                        {s.highlights.slice(0, 3).map((h) => (
                          <Badge key={h} variant="outline">
                            {h}
                          </Badge>
                        ))}
                        {s.photoCount > 0 && <span className="text-muted-foreground">{s.photoCount} photos</span>}
                      </div>
                    </>
                  )}
                  <div>
                    {s.openable ? (
                      <a
                        href={`#${s.slug}`}
                        data-open-pg={s.slug}
                        aria-controls={s.slug}
                        aria-expanded={isOpen}
                        className={cn(buttonVariants({ variant: isOpen ? "outline" : "default", size: "lg" }), "group/btn")}
                      >
                        {isOpen ? "Details open below" : "Explore details"}
                        <ArrowDownIcon data-icon="inline-end" aria-hidden className="transition-transform group-hover/btn:translate-y-0.5" />
                      </a>
                    ) : (
                      <span className="text-sm">Photos, rooms and prices for this PG are on their way.</span>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      {/* The showcases: all in the HTML, one visible at a time */}
      <div>
        {showcases.map(({ slug, node }) => (
          <div key={slug} id={slug} data-showcase="" hidden={open !== slug} className="mt-16 scroll-mt-4 overflow-hidden">
            {node}
          </div>
        ))}
      </div>
    </div>
  )
}
