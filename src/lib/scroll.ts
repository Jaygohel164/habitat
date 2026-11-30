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

/** Glide to the top of the page. */
export function scrollToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (lenis && !reduce) lenis.scrollTo(0, { duration: 1.2 })
  else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
}

/** Ask the "Our PGs" explorer to open a home (or scroll to its row if it has no details yet). */
export const OPEN_PG_EVENT = "dpg:open"
export function requestOpenPg(slug: string) {
  window.dispatchEvent(new CustomEvent(OPEN_PG_EVENT, { detail: slug }))
}

/**
 * Same-page navigation for "/#section" links: glides there instead of jumping.
 * Returns true when it handled the click (we're on the homepage and the target exists).
 */
export function smoothNav(href: string): boolean {
  if (location.pathname !== "/") return false
  if (href === "/") {
    scrollToTop()
    return true
  }
  if (!href.startsWith("/#")) return false
  const el = document.getElementById(href.slice(2))
  if (!el) return false
  scrollToEl(el)
  return true
}
