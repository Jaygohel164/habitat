"use client"

/**
 * Single GSAP entry point. Import motion tools from here, never from "gsap" directly,
 * so plugins are registered once and tree-shaking stays predictable.
 * GSAP 3.13+ ships all plugins (SplitText, ScrollTrigger, DrawSVG) free under its standard licence.
 */
import gsap from "gsap"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP)
gsap.defaults({ ease: "power3.out", duration: 0.9 })

/** Animate only for visitors who haven't asked their device to reduce motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"
export const DESKTOP_MOTION = "(prefers-reduced-motion: no-preference) and (min-width: 768px)"

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP }
