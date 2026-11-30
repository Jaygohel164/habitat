"use client"

import { useEffect } from "react"
import Lenis from "lenis"

import { MOTION_OK, ScrollTrigger, gsap } from "@/lib/gsap"
import { setLenis } from "@/lib/scroll"

/**
 * Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Off for reduced-motion users; touch keeps native scrolling (syncTouch: false).
 */
export function SmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return
    const lenis = new Lenis({ duration: 1.1, anchors: { offset: -72 }, autoRaf: false })
    setLenis(lenis)
    lenis.on("scroll", ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(tick)
      setLenis(null)
      lenis.destroy()
    }
  }, [])
  return null
}
