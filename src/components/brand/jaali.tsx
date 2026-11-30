"use client"

import { useRef } from "react"

import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * Lattice ("jaali") reveal: a grid of lime-wash cells covering a photo that turn and
 * shrink away in a diagonal wave. The cover is only shown when the root has
 * `.motion` (set before paint in layout.tsx for no-preference users), and a CSS
 * fallback lifts it after 3 s if scripts never run, so photos are never left hidden.
 */
export function LatticeReveal({
  cols = 6,
  rows = 8,
  trigger = "load",
  className,
}: {
  cols?: number
  rows?: number
  trigger?: "load" | "scroll"
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add(MOTION_OK, () => {
        gsap.set(el, { visibility: "visible", animation: "none" })
        gsap.to(el.children, {
          scale: 0,
          rotate: 45,
          duration: 0.75,
          ease: "power3.inOut",
          stagger: { grid: [rows, cols], from: "start", amount: 0.9 },
          delay: trigger === "load" ? 0.25 : 0,
          scrollTrigger: trigger === "scroll" ? { trigger: el, start: "top 80%", once: true } : undefined,
          onComplete: () => gsap.set(el, { display: "none" }),
        })
      })
      mm.add("(prefers-reduced-motion: reduce)", () => gsap.set(el, { display: "none" }))
    },
    { scope: ref }
  )
  return (
    <div
      ref={ref}
      aria-hidden
      data-lattice=""
      className={cn("pointer-events-none absolute inset-0 z-10 grid", className)}
      style={{ gridTemplateColumns: `repeat(${cols},1fr)`, gridTemplateRows: `repeat(${rows},1fr)` }}
    >
      {Array.from({ length: cols * rows }, (_, i) => (
        <span key={i} className="-m-px bg-background" />
      ))}
    </div>
  )
}

/** Thin lattice band that draws itself as it scrolls into view. */
export function JaaliDivider({ className, tone = "terracotta" }: { className?: string; tone?: "terracotta" | "sandstone" }) {
  const ref = useRef<SVGSVGElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(ref.current!.querySelectorAll("path"), {
          drawSVG: "0%",
          duration: 1.4,
          ease: "power2.inOut",
          stagger: 0.04,
          scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
        })
      })
    },
    { scope: ref }
  )
  const n = 14
  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox={`0 0 ${n * 24} 24`}
      className={cn("h-6 w-auto", tone === "terracotta" ? "text-primary" : "text-sandstone", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
    >
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(${i * 24} 0)`}>
          <path d="M12 1 23 12 12 23 1 12Z" />
          <path d="M12 7 17 12 12 17 7 12Z" />
        </g>
      ))}
    </svg>
  )
}

/** Arched (jharokha) frame. Used once per page for the lead photo. */
export function ArchFrame({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("arch relative overflow-hidden", className)}>{children}</div>
}
