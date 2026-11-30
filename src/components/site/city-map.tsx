"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRightIcon, MapIcon, NavigationIcon } from "lucide-react"
import type { Map as MapLibreMap, Marker } from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"

import { Placeholder } from "@/components/site/placeholder"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { MapLocation } from "@/lib/content"
import { MOTION_OK } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * OpenFreeMap: free OpenStreetMap vector tiles, no API key, no cookies, no view limits.
 * Attribution is added automatically by MapLibre. https://openfreemap.org
 */
const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty"
const VADODARA: [number, number] = [73.1812, 22.3072] // [lng, lat], city centre

const genderLabel = { boys: "Boys", girls: "Girls", "co-living": "Co-living" } as const

/** Direction A palette applied over the Liberty style (keeps all of its detail). */
const PAINT: [RegExp, Record<string, string>][] = [
  [/^background$/, { "background-color": "#f3eee4" }],
  [/^landuse_residential$/, { "fill-color": "#ece4d6" }],
  [/^(park|landcover_grass|landcover_wood|landuse_pitch)$/, { "fill-color": "#dfe3cd" }],
  [/^landuse_(hospital|school)$/, { "fill-color": "#f1e0cf" }],
  [/^water$/, { "fill-color": "#bcc6dd" }],
  [/^waterway_(river|other|tunnel)$/, { "line-color": "#9eabca" }],
  [/^building$/, { "fill-color": "#e6dccd" }],
  [/^building-3d$/, { "fill-extrusion-color": "#e6dccd" }],
  [/^(road|bridge|tunnel)_(minor|street|service_track|link|path_pedestrian)$/, { "line-color": "#fffdf8" }],
  [/^(road|bridge|tunnel)_secondary_tertiary$/, { "line-color": "#fbf1df" }],
  [/^(road|bridge|tunnel)_trunk_primary$/, { "line-color": "#f2d8b6" }],
  [/^(road|bridge|tunnel)_motorway(_link)?$/, { "line-color": "#e8c9a0" }],
  [/_casing$/, { "line-color": "#d9ccb7" }],
  [/_(major|transit)_rail$/, { "line-color": "#a3978a" }],
  [/^label_(city|town|village|other)/, { "text-color": "#201c18", "text-halo-color": "#f3eee4" }],
  [/^highway-name/, { "text-color": "#6b5f52", "text-halo-color": "#fbf8f2" }],
  [/^poi_/, { "text-color": "#6b5f52", "text-halo-color": "#f3eee4" }],
  [/^(water_name|waterway_line_label)/, { "text-color": "#22325f", "text-halo-color": "#f3eee4" }],
]

function applyPalette(map: MapLibreMap) {
  for (const layer of map.getStyle().layers ?? []) {
    for (const [re, paint] of PAINT) {
      if (!re.test(layer.id)) continue
      for (const [prop, value] of Object.entries(paint)) {
        try {
          map.setPaintProperty(layer.id, prop as Parameters<MapLibreMap["setPaintProperty"]>[1], value)
        } catch {
          // property not valid for this layer type: skip
        }
      }
    }
  }
}

/**
 * Detailed, interactive street map of Vadodara (MapLibre GL + OpenFreeMap tiles) in the
 * site's colours. Each PG is a numbered pin; clicking a pin opens Google Maps directions
 * (the app on phones) and hovering previews it in the card. The map script loads only
 * when the section nears the screen; plain scrolling keeps moving the page.
 */
export function CityMap({ locations }: { locations: MapLocation[] }) {
  const box = useRef<HTMLDivElement>(null)
  const markers = useRef<Map<string, Marker>>(new Map())
  const [active, setActive] = useState<string>(locations.find((l) => l.geo)?.slug ?? locations[0]?.slug ?? "")
  const [ready, setReady] = useState(false)
  const current = locations.find((l) => l.slug === active)
  const pinnedCount = locations.filter((l) => l.geo).length

  useEffect(() => {
    const el = box.current
    if (!el) return
    let map: MapLibreMap | undefined
    let cancelled = false
    const markerMap = markers.current

    const start = async () => {
      const { Map: MapGL, Marker: MarkerGL, NavigationControl, LngLatBounds, setWorkerUrl } = await import("maplibre-gl")
      if (cancelled) return
      // Worker served as a static file (copied by scripts/copy-maplibre-worker.mjs)
      setWorkerUrl("/vendor/maplibre-gl-worker.mjs")
      const motion = window.matchMedia(MOTION_OK).matches
      const instance = new MapGL({
        container: el,
        style: STYLE_URL,
        center: VADODARA,
        zoom: motion ? 10.6 : 12,
        pitch: motion ? 55 : 0,
        bearing: motion ? -18 : 0,
        cooperativeGestures: true,
        attributionControl: { compact: true },
      })
      map = instance
      instance.addControl(new NavigationControl({ showCompass: false }), "top-right")
      instance.on("style.load", () => applyPalette(instance))
      instance.on("load", () => {
        setReady(true)
        const bounds = new LngLatBounds()
        const pinned = locations.filter((l) => l.geo)
        locations.forEach((l, i) => {
          if (!l.geo) return
          const a = document.createElement("a")
          a.href = l.directions ?? `https://www.google.com/maps/dir/?api=1&destination=${l.geo.lat},${l.geo.lng}`
          a.target = "_blank"
          a.rel = "noreferrer"
          a.className = "dpg-pin"
          a.setAttribute("aria-label", `Directions to ${l.name}${l.area ? `, ${l.area}` : ""} in Google Maps (opens in a new tab)`)
          const name = document.createElement("span")
          name.className = "dpg-pin__name"
          name.textContent = l.name
          const badge = document.createElement("span")
          badge.className = "dpg-pin__badge"
          badge.textContent = String(i + 1)
          a.append(name, badge)
          a.addEventListener("mouseenter", () => setActive(l.slug))
          a.addEventListener("focus", () => setActive(l.slug))
          markerMap.set(l.slug, new MarkerGL({ element: a, anchor: "bottom" }).setLngLat([l.geo.lng, l.geo.lat]).addTo(instance))
          bounds.extend([l.geo.lng, l.geo.lat])
        })
        // Cinematic settle: from a tilted overview down to the pins (or the city centre)
        const fit = pinned.length > 1 ? instance.cameraForBounds(bounds, { padding: 90, maxZoom: 14 }) : undefined
        const only = pinned[0]?.geo
        const camera = {
          center: fit?.center ?? (pinned.length === 1 && only ? ([only.lng, only.lat] as [number, number]) : VADODARA),
          zoom: fit?.zoom ?? (pinned.length === 1 ? 14 : 12.2),
          bearing: 0,
        }
        if (motion) instance.flyTo({ ...camera, pitch: 35, duration: 3200, curve: 1.3 })
        else instance.jumpTo({ ...camera, pitch: 0 })
      })
    }

    // Load MapLibre only when the section is close to the screen
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          void start()
        }
      },
      { rootMargin: "400px" }
    )
    io.observe(el)
    return () => {
      cancelled = true
      io.disconnect()
      markerMap.clear()
      map?.remove()
    }
  }, [locations])

  // Highlight the active pin
  useEffect(() => {
    markers.current.forEach((m, slug) => m.getElement().classList.toggle("is-active", slug === active))
  }, [active, ready])

  return (
    <div className="grid gap-10 md:grid-cols-12 md:items-start">
      <div className="relative md:col-span-7">
        <div
          ref={box}
          role="region"
          aria-label="Interactive map of Vadodara with Dwarkesh PG locations"
          className="jaali-texture relative h-[440px] overflow-hidden rounded-sm border border-border bg-secondary md:h-[560px]"
        >
          {!ready && (
            <p className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <MapIcon className="size-4" aria-hidden /> Loading map of Vadodara…
            </p>
          )}
        </div>
        {pinnedCount === 0 && (
          <p className="mt-3">
            <Placeholder>Pins appear as each location&apos;s Google Maps link is added</Placeholder>
          </p>
        )}
        <p className="mt-3 text-xs text-muted-foreground">Use two fingers, or Ctrl + scroll, to move and zoom the map.</p>
      </div>

      <div className="flex flex-col gap-6 md:col-span-5">
        <ul className="flex flex-col border-t border-border" aria-label="Dwarkesh PG locations">
          {locations.map((l, i) => {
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
                    <span className="text-sm tabular-nums">{i + 1}</span>
                    <span className="font-heading text-2xl">{l.name}</span>
                  </span>
                  <span className="text-sm">{l.area}</span>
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
              <span className="font-heading text-3xl">{current.name}</span>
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
              <Link href={`/locations/${current.slug}`} className={buttonVariants()}>
                View this PG
                <ArrowUpRightIcon data-icon="inline-end" aria-hidden />
              </Link>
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
