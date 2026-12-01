"use client"

import { useRef } from "react"

import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap"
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
 * Section heading with a highlighter mark: the mark swipes across once as the heading
 * arrives (the Notebook theme's signature moment). Fully marked without motion.
 */
export function HighlightHeading({
  as: Tag = "h2",
  children,
  className,
  id,
}: {
  as?: "h1" | "h2" | "h3"
  children: React.ReactNode
  className?: string
  id?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const mark = ref.current?.querySelector("[data-highlight]")
        if (!mark) return
        gsap.fromTo(
          mark,
          { backgroundSize: "0% 100%" },
          {
            backgroundSize: "100% 100%",
            duration: 1.1,
            ease: "power2.inOut",
            delay: 0.15,
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          }
        )
      })
    },
    { scope: ref }
  )
  return (
    <Tag ref={ref} id={id} className={className}>
      <span data-highlight="" className="highlight">
        {children}
      </span>
    </Tag>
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
