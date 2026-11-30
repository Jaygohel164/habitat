"use client"

import type Lenis from "lenis"

/** The page's Lenis instance (set by <SmoothScroll>), or null when smooth scroll is off. */
let lenis: Lenis | null = null
export function setLenis(instance: Lenis | null) {
  lenis = instance
}

const HEADER_OFFSET = 72

/** Glide to an element (Lenis when active, else native; instant for reduced motion). */
export function scrollToEl(el: Element, { offset = HEADER_OFFSET, immediate = false } = {}) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (lenis && !reduce && !immediate) {
    lenis.scrollTo(el as HTMLElement, { offset: -offset, duration: 1.2 })
    return
  }
  const top = el.getBoundingClientRect().top + window.scrollY - offset
  window.scrollTo({ top, behavior: reduce || immediate ? "auto" : "smooth" })
}
