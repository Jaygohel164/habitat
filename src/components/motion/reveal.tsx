"use client"

import { useRef } from "react"

import { MOTION_OK, SplitText, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * Rises and fades in every descendant marked `data-reveal` as it enters the viewport.
 * Content is fully visible without JS or with reduced motion: animations only run "from".
 */
export function Reveal({ children, className, stagger = 0.08 }: { children: React.ReactNode; className?: string; stagger?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", ref.current)
        if (!items.length) return
        gsap.from(items, {
          y: 36,
          autoAlpha: 0,
          stagger,
          scrollTrigger: { trigger: ref.current, start: "top 82%", once: true },
        })
      })
    },
    { scope: ref }
  )
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

/**
 * Section heading whose words fill from pale to ink as you scroll (the effect from the
 * reference recording), finished early so it is never left half-readable.
 * mode "rise": lines slide up out of a mask once, used for hero-sized type.
 */
export function SplitHeading({
  as: Tag = "h2",
  children,
  className,
  mode = "fill",
  id,
}: {
  as?: "h1" | "h2" | "h3"
  children: string
  className?: string
  mode?: "fill" | "rise"
  id?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        if (!ref.current) return
        const split = SplitText.create(ref.current, {
          type: mode === "fill" ? "words" : "lines",
          mask: mode === "rise" ? "lines" : undefined,
          aria: "auto",
          autoSplit: true,
          onSplit(self) {
            if (mode === "rise") {
              return gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.09, ease: "expo.out", delay: 0.15 })
            }
            // Phones: tied to the finger, the fill often stops half-grey (short screen, call bar
            // at the bottom), so there it plays once, word by word, as the heading arrives.
            if (window.matchMedia("(max-width: 767px)").matches) {
              return gsap.fromTo(
                self.words,
                { opacity: 0.18 },
                { opacity: 1, duration: 0.5, stagger: 0.09, ease: "power1.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } }
              )
            }
            return gsap.fromTo(
              self.words,
              { opacity: 0.18 },
              {
                opacity: 1,
                ease: "none",
                stagger: 0.12,
                scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 45%", scrub: true },
              }
            )
          },
        })
        return () => split.revert()
      })
    },
    { scope: ref }
  )
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  )
}

/** Image wipe: the frame opens upward while the picture settles from a slight zoom. */
export function ClipReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const inner = ref.current?.firstElementChild
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } })
        tl.from(ref.current, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "expo.inOut" })
        if (inner) tl.from(inner, { scale: 1.18, duration: 1.6, ease: "expo.out" }, 0)
      })
    },
    { scope: ref }
  )
  return (
    <div ref={ref} className={cn("overflow-hidden [clip-path:inset(0%_0%_0%_0%)]", className)}>
      {children}
    </div>
  )
}

/** Counts up to a real, owner-provided number once it scrolls into view. */
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const obj = { n: 0 }
        gsap.to(obj, {
          n: value,
          duration: 1.8,
          ease: "power2.out",
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
          onUpdate: () => {
            if (ref.current) ref.current.textContent = Math.round(obj.n).toLocaleString("en-IN") + suffix
          },
        })
      })
    },
    { scope: ref }
  )
  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </span>
  )
}
