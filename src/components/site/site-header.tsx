"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ChevronDownIcon, MenuIcon, PhoneIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { navItems, type NavHome } from "@/components/site/nav"
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap"
import { requestOpenPg, smoothNav } from "@/lib/scroll"
import { cn } from "@/lib/utils"

const linkCls =
  "group relative rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"

/** Open a home from the menu: on the homepage via the explorer, elsewhere by navigating to /#pg-N. */
function goHome(slug: string, openable: boolean) {
  if (location.pathname === "/") requestOpenPg(slug)
  else location.href = openable ? `/#${slug}` : "/#our-pgs"
}

/**
 * Sticky header: reading-progress line; hides on scroll down, returns on scroll up.
 * "Our PGs" opens a small list of all homes; every menu link glides to its section.
 */
export function SiteHeader({ name, phone = null, homes = [] }: { name: string; phone?: string | null; homes?: NavHome[] }) {
  const callHref = phone ? `tel:${phone}` : "/#contact"
  const ref = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLLIElement>(null)
  const [homesOpen, setHomesOpen] = useState(false)
  // A click right after hover-open must not close the menu again
  const hoverOpenedAt = useRef(0)
  const [sheetOpen, setSheetOpen] = useState(false)

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.to("[data-progress]", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } })
        const hide = gsap.to(ref.current, { yPercent: -100, duration: 0.35, ease: "power2.out", paused: true })
        const st = ScrollTrigger.create({
          start: 120,
          end: "max",
          onUpdate: (self) => (self.direction === 1 ? hide.play() : hide.reverse()),
        })
        return () => st.kill()
      })
    },
    { scope: ref }
  )

  // Close the homes menu on Esc or a click outside
  useEffect(() => {
    if (!homesOpen) return
    const onDown = (e: PointerEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setHomesOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setHomesOpen(false)
        menuRef.current?.querySelector<HTMLElement>("[data-homes-trigger]")?.focus()
      }
    }
    window.addEventListener("pointerdown", onDown)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("pointerdown", onDown)
      window.removeEventListener("keydown", onKey)
    }
  }, [homesOpen])

  const onNav = (e: React.MouseEvent, href: string) => {
    if (smoothNav(href)) e.preventDefault()
    setHomesOpen(false)
  }

  /** Phone menu: close the sheet first, then glide (so the page isn't scroll-locked). */
  const afterSheet = (fn: () => void) => {
    setSheetOpen(false)
    window.setTimeout(fn, 320)
  }

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          onClick={(e) => onNav(e, "/")}
          className="flex items-baseline gap-2 rounded-sm font-heading text-2xl font-medium tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          {name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) =>
              item.homesMenu ? (
                <li
                  key={item.href}
                  ref={menuRef}
                  className="relative"
                  onMouseEnter={() => {
                    hoverOpenedAt.current = Date.now()
                    setHomesOpen(true)
                  }}
                  onMouseLeave={() => setHomesOpen(false)}
                >
                  <button
                    type="button"
                    data-homes-trigger=""
                    aria-expanded={homesOpen}
                    aria-controls="homes-menu"
                    onClick={() => setHomesOpen((v) => (Date.now() - hoverOpenedAt.current < 600 ? true : !v))}
                    className={cn(linkCls, "flex items-center gap-1", homesOpen && "text-foreground")}
                  >
                    {item.label}
                    <ChevronDownIcon className={cn("size-4 transition-transform duration-300", homesOpen && "rotate-180")} aria-hidden />
                  </button>
                  {/* hover bridge + panel */}
                  <div
                    id="homes-menu"
                    hidden={!homesOpen}
                    className="absolute top-full left-1/2 w-[22rem] -translate-x-1/2 pt-3"
                  >
                    <div className="overflow-hidden rounded-sm border border-border bg-card shadow-lg">
                      <a
                        href={item.href}
                        onClick={(e) => onNav(e, item.href)}
                        className="flex items-center justify-between border-b border-border bg-secondary px-5 py-4 font-medium transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                      >
                        All {homes.length} homes
                        <ChevronDownIcon className="size-4 -rotate-90" aria-hidden />
                      </a>
                      <ul>
                        {homes.map((h) => (
                          <li key={h.slug}>
                            <a
                              href={h.openable ? `/#${h.slug}` : "/#our-pgs"}
                              onClick={(e) => {
                                e.preventDefault()
                                setHomesOpen(false)
                                goHome(h.slug, h.openable)
                              }}
                              className="flex items-baseline justify-between gap-4 px-5 py-3 transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none focus-visible:ring-inset"
                            >
                              <span className="flex flex-col">
                                {h.name !== h.label && <span className="text-xs text-primary-active">{h.label}</span>}
                                <span className="font-heading text-xl">{h.name}</span>
                              </span>
                              <span className="text-xs whitespace-nowrap text-muted-foreground">{h.openable ? "View" : "Coming soon"}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} onClick={(e) => onNav(e, item.href)} className={linkCls}>
                    {item.label}
                    <span aria-hidden className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={callHref} className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
            <PhoneIcon data-icon="inline-start" aria-hidden />
            Call us
          </a>
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")} aria-label="Open menu">
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="jaali-texture overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="font-heading text-3xl font-medium">{name}</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="px-4 pb-8">
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.href} className="border-b border-border">
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault()
                          afterSheet(() => {
                            if (!smoothNav(item.href)) location.href = item.href
                          })
                        }}
                        className="block py-4 font-heading text-2xl"
                      >
                        {item.label}
                      </a>
                      {item.homesMenu && (
                        <ul className="mb-3 flex flex-col border-l border-primary/40 pl-4">
                          {homes.map((h) => (
                            <li key={h.slug}>
                              <a
                                href={h.openable ? `/#${h.slug}` : "/#our-pgs"}
                                onClick={(e) => {
                                  e.preventDefault()
                                  afterSheet(() => goHome(h.slug, h.openable))
                                }}
                                className="flex min-h-11 items-center justify-between gap-3 py-2"
                              >
                                <span className="text-lg">{h.name}</span>
                                <span className="text-xs text-muted-foreground">{h.openable ? "View" : "Coming soon"}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
                <a href={callHref} onClick={() => setSheetOpen(false)} className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}>
                  <PhoneIcon data-icon="inline-start" aria-hidden />
                  Call to book a visit
                </a>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <span data-progress aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-primary" />
    </header>
  )
}
