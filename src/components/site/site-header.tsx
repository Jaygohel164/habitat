"use client"

import { useRef } from "react"
import Link from "next/link"
import { MenuIcon, PhoneIcon } from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { navItems } from "@/components/site/nav"
import { MOTION_OK, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap"
import { cn } from "@/lib/utils"


/**
 * Sticky header: a terracotta line shows reading progress; the bar slides away while
 * scrolling down and returns on scroll up, so photos get the full screen.
 */
export function SiteHeader({ name, phone = null }: { name: string; phone?: string | null }) {
  const callHref = phone ? `tel:${phone}` : "/#contact"
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.to("[data-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
        })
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

  return (
    <header ref={ref} className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-baseline gap-2 rounded-sm font-heading text-2xl font-medium tracking-tight focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background focus-visible:outline-none">
          {name}
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative rounded-sm px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                >
                  {item.label}
                  <span aria-hidden className="absolute inset-x-3 bottom-1 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={callHref} className={cn(buttonVariants({ size: "sm" }), "hidden sm:inline-flex")}>
            <PhoneIcon data-icon="inline-start" aria-hidden />
            Call us
          </a>
          <Sheet>
            <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "lg:hidden")} aria-label="Open menu">
              <MenuIcon />
            </SheetTrigger>
            <SheetContent side="right" className="jaali-texture">
              <SheetHeader>
                <SheetTitle className="font-heading text-3xl font-medium">{name}</SheetTitle>
                <SheetDescription className="sr-only">Site navigation</SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile" className="px-4">
                <ul className="flex flex-col">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <SheetClose render={<Link href={item.href} />} nativeButton={false} className="block border-b border-border py-4 font-heading text-2xl">
                        {item.label}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
                <SheetClose render={<a href={callHref} />} nativeButton={false} className={cn(buttonVariants({ size: "lg" }), "mt-6 w-full")}>
                  <PhoneIcon data-icon="inline-start" aria-hidden />
                  Call to book a visit
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
      <span data-progress aria-hidden className="absolute inset-x-0 -bottom-px h-0.5 origin-left scale-x-0 bg-primary" />
    </header>
  )
}
