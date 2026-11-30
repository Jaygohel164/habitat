"use client"

import { useMemo, useState } from "react"
import { ArrowDownIcon, NavigationIcon } from "lucide-react"

import { MapCanvas } from "@/components/site/map-canvas"
import { Placeholder } from "@/components/site/placeholder"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { MapLocation } from "@/lib/content"
import { cn } from "@/lib/utils"

const genderLabel = { boys: "Boys", girls: "Girls", "co-living": "Co-living" } as const

/**
 * "Find us": all PGs on one map with a list and a preview card. Pins and Directions links open
 * Google Maps; "See this PG" opens that PG's showcase on the homepage (/#pg-N).
 */
export function CityMap({ locations }: { locations: MapLocation[] }) {
  const numbered = useMemo(() => locations.map((l, i) => ({ ...l, number: i + 1 })), [locations])
  const [active, setActive] = useState<string>(locations.find((l) => l.geo)?.slug ?? locations[0]?.slug ?? "")
  const current = numbered.find((l) => l.slug === active)
  const pinnedCount = locations.filter((l) => l.geo).length

  return (
    <div className="grid gap-10 md:grid-cols-12 md:items-start">
      <div className="relative md:col-span-7">
        <MapCanvas locations={numbered} active={active} onActive={setActive} className="h-[440px] md:h-[560px]" />
        {pinnedCount < locations.length && (
          <p className="mt-3">
            <Placeholder>Pins appear as each PG&apos;s Google Maps link is added</Placeholder>
          </p>
        )}
        <p className="mt-3 text-xs text-muted-foreground">Use two fingers, or Ctrl + scroll, to move and zoom the map.</p>
      </div>

      <div className="flex flex-col gap-6 md:col-span-5">
        <ul className="flex flex-col border-t border-border" aria-label="Dwarkesh PG locations">
          {numbered.map((l) => {
            const on = l.slug === active
            return (
              <li key={l.slug} className="flex items-center gap-4 border-b border-border">
                <button
                  type="button"
                  onClick={() => setActive(l.slug)}
                  aria-pressed={on}
                  className={cn(
                    "flex flex-1 items-center justify-between gap-4 py-4 text-left transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    on ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="flex items-baseline gap-3">
                    <span className="text-sm tabular-nums">{l.number}</span>
                    <span className="type-display text-lg">{l.name}</span>
                  </span>
                  {l.area && l.area !== l.name && <span className="text-sm">{l.area}</span>}
                </button>
                {l.directions ? (
                  <a
                    href={l.directions}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Directions to ${l.name} in Google Maps (opens in a new tab)`}
                    className="flex min-h-11 items-center gap-1.5 rounded-sm px-2 text-sm font-medium text-primary-active hover:underline focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <NavigationIcon className="size-4" aria-hidden />
                    Directions
                  </a>
                ) : (
                  <span className="text-xs text-muted-foreground">pin to come</span>
                )}
              </li>
            )
          })}
        </ul>

        {current && (
          <div className="flex flex-col gap-4 rounded-sm border border-border bg-card p-6" aria-live="polite">
            <div className="flex flex-wrap items-center gap-2">
              <span className="type-display text-2xl">{current.name}</span>
              {current.gender ? <Badge variant="secondary">{genderLabel[current.gender]}</Badge> : <Placeholder>Boys / girls</Placeholder>}
            </div>
            <p className="text-muted-foreground">
              {current.area ?? <Placeholder>Area</Placeholder>}, Vadodara · from{" "}
              {current.rentFrom != null ? (
                <span className="text-foreground tabular-nums">₹{current.rentFrom.toLocaleString("en-IN")}/month</span>
              ) : (
                <Placeholder>₹ rent</Placeholder>
              )}
            </p>
            <div className="flex flex-wrap gap-3">
              <a href={`#${current.slug}`} data-open-pg={current.slug} className={buttonVariants()}>
                See this PG
                <ArrowDownIcon data-icon="inline-end" aria-hidden />
              </a>
              {current.directions ? (
                <a href={current.directions} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline" })}>
                  <NavigationIcon data-icon="inline-start" aria-hidden />
                  Directions
                </a>
              ) : (
                <Placeholder>Directions turn on with the Google Maps link</Placeholder>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
