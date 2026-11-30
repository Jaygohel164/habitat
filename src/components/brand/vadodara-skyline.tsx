"use client"

import { useRef } from "react"

import { MOTION_OK, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/*
 * Vadodara in one line: our own simplified drawing, inspired by the city's landmarks
 * (the arcaded palace front with its tower, a temple spire, the square city gate, domed
 * pavilions). Built from the same arches as the jaali motif. Decorative only.
 * Draws itself once when it scrolls in; fully drawn without JS or with reduced motion.
 */

const G = 230 // ground line

/** A row of n round-topped arches, each w wide and h tall, standing on line `base`, starting at x. */
function arches(x: number, n: number, w: number, h: number, gap = 6, base = G) {
  let d = ""
  for (let i = 0; i < n; i++) {
    const ax = x + i * (w + gap)
    d += `M${ax} ${base}V${base - h + w / 2}A${w / 2} ${w / 2} 0 0 1 ${ax + w} ${base - h + w / 2}V${base}`
  }
  return d
}

/** An onion dome sitting on a drum: base width w at (cx, y). */
function dome(cx: number, y: number, w: number, tall = 1) {
  const r = w / 2
  const top = y - w * 0.95 * tall
  return (
    `M${cx - r} ${y}C${cx - r} ${y - r * 0.9} ${cx - r * 0.25} ${top + r * 0.55} ${cx} ${top}` +
    `C${cx + r * 0.25} ${top + r * 0.55} ${cx + r} ${y - r * 0.9} ${cx + r} ${y}Z` +
    `M${cx} ${top}V${top - w * 0.35}`
  )
}

/** A small pavilion (chhatri): four posts, a slab and a dome. */
function chhatri(cx: number, y: number, w: number) {
  const r = w / 2
  return (
    `M${cx - r} ${y}V${y - w * 0.7}M${cx + r} ${y}V${y - w * 0.7}M${cx - r - 4} ${y - w * 0.7}H${cx + r + 4}` +
    dome(cx, y - w * 0.7, w * 0.9)
  )
}

const paths = [
  // ground
  `M0 ${G}H1200`,

  // Temple: plinth, sanctum and a curved spire with side turrets
  `M70 ${G}V${G - 60}H250V${G}`,
  arches(92, 3, 34, 44, 18),
  `M110 ${G - 60}C118 ${G - 120} 140 ${G - 165} 160 ${G - 182}C180 ${G - 165} 202 ${G - 120} 210 ${G - 60}`,
  `M160 ${G - 182}V${G - 206}l14 4l-14 5`, // a temple flag (dhvaja),
  dome(84, G - 60, 22),
  dome(236, G - 60, 22),

  // Palace: a long arcaded front, upper storey, side domes and a tall central tower
  `M320 ${G}V${G - 70}H880V${G}`,
  arches(334, 8, 22, 46),
  arches(646, 8, 22, 46),
  `M340 ${G - 70}V${G - 110}H860V${G - 70}`,
  arches(352, 8, 14, 30, 10, G - 70),
  arches(656, 8, 14, 30, 10, G - 70),
  dome(360, G - 110, 40),
  dome(840, G - 110, 40),
  chhatri(450, G - 110, 22),
  chhatri(750, G - 110, 22),
  // tower: shaft, clock, gallery, crowning dome
  `M565 ${G - 70}V${G - 200}H635V${G - 70}`,
  `M600 ${G - 122}m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0M600 ${G - 122}V${G - 132}M600 ${G - 122}H608`,
  arches(578, 3, 12, 30, 4, G - 160),
  `M558 ${G - 200}H642M565 ${G - 200}V${G - 222}H635V${G - 200}`,
  dome(600, G - 222, 56, 1.1),

  // City gate: square block, big central arch, corner turrets
  `M940 ${G}V${G - 120}H1080V${G}`,
  `M985 ${G}V${G - 52}A25 25 0 0 1 1035 ${G - 52}V${G}`,
  arches(952, 1, 20, 40),
  arches(1048, 1, 20, 40),
  `M940 ${G - 90}H1080`,
  arches(960, 4, 18, 22, 12, G - 90),
  chhatri(950, G - 120, 18),
  chhatri(1070, G - 120, 18),
  dome(1010, G - 120, 34),

  // A neem tree and a far pavilion
  `M1135 ${G}V${G - 40}M1135 ${G - 40}c-30 0 -34 -40 -8 -46c-2 -26 34 -30 40 -8c26 -2 30 34 6 40c4 14 -20 22 -38 14`,
  chhatri(290, G, 16),
]

export function VadodaraSkyline({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(ref.current!.querySelectorAll("path"), {
          drawSVG: "0%",
          duration: 2.4,
          stagger: 0.04,
          ease: "power2.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
        })
      })
    },
    { scope: ref },
  )
  return (
    <svg
      ref={ref}
      aria-hidden
      viewBox="0 0 1200 240"
      preserveAspectRatio="xMidYMax meet"
      className={cn("h-auto w-full overflow-visible", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths.map((d, i) => (
        <path key={i} d={d} vectorEffect="non-scaling-stroke" />
      ))}
    </svg>
  )
}
