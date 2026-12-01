"use client"

import { useEffect, useRef, useState } from "react"
import { MapIcon } from "lucide-react"
import type { Map as MapLibreMap, Marker } from "maplibre-gl"
import "maplibre-gl/dist/maplibre-gl.css"

import type { MapLocation } from "@/lib/content"
import { MOTION_OK } from "@/lib/gsap"
import { cn } from "@/lib/utils"

/**
 * OpenFreeMap: free OpenStreetMap vector tiles, no API key, no cookies, no view limits.
 * Attribution is added automatically by MapLibre. https://openfreemap.org
 */
const STYLE_URL = "https://tiles.openfreemap.org/styles/liberty"
const VADODARA: [number, number] = [73.1812, 22.3072] // [lng, lat], city centre

/** "Under the banyan" palette applied over the Liberty style (keeps all of its detail). */
const PAINT: [RegExp, Record<string, string>][] = [
  [/^background$/, { "background-color": "#f5f6f2" }],
  [/^landuse_residential$/, { "fill-color": "#eceee9" }],
  [/^(park|landcover_grass|landcover_wood|landuse_pitch)$/, { "fill-color": "#d9e6da" }],
  [/^landuse_(hospital|school)$/, { "fill-color": "#e9ece4" }],
  [/^water$/, { "fill-color": "#c4d8de" }],
  [/^waterway_(river|other|tunnel)$/, { "line-color": "#9fbcc6" }],
  [/^building$/, { "fill-color": "#e2e6e0" }],
  [/^building-3d$/, { "fill-extrusion-color": "#e2e6e0" }],
  [/^(road|bridge|tunnel)_(minor|street|service_track|link|path_pedestrian)$/, { "line-color": "#ffffff" }],
  [/^(road|bridge|tunnel)_secondary_tertiary$/, { "line-color": "#fbfcf9" }],
  [/^(road|bridge|tunnel)_trunk_primary$/, { "line-color": "#e3ece4" }],
  [/^(road|bridge|tunnel)_motorway(_link)?$/, { "line-color": "#cddfd1" }],
  [/_casing$/, { "line-color": "#d3dad4" }],
  [/_(major|transit)_rail$/, { "line-color": "#9aa49e" }],
  [/^label_(city|town|village|other)/, { "text-color": "#1c2420", "text-halo-color": "#f5f6f2" }],
  [/^highway-name/, { "text-color": "#424e48", "text-halo-color": "#ffffff" }],
  [/^poi_/, { "text-color": "#424e48", "text-halo-color": "#f5f6f2" }],
  [/^(water_name|waterway_line_label)/, { "text-color": "#2f5560", "text-halo-color": "#f5f6f2" }],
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
 * Detailed street map of Vadodara (MapLibre GL + OpenFreeMap), recoloured to the site palette.
 * Pins are numbered by `number` (the PG's place in the list); clicking a pin opens Google Maps
 * directions (the app on phones), hovering/focusing calls onActive. Loads only when near the
 * screen; plain scrolling keeps moving the page (cooperative gestures).
 */
export function MapCanvas({
  locations,
  active,
  onActive,
  zoomSingle = 15,
  className,
  label = "Interactive map of Vadodara with Dwarkesh PG locations",
}: {
  locations: (MapLocation & { number: number })[]
  active?: string
  onActive?: (slug: string) => void
  zoomSingle?: number
  className?: string
  label?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const markers = useRef<Map<string, Marker>>(new Map())
  const activeRef = useRef(onActive)
  useEffect(() => {
    activeRef.current = onActive
  }, [onActive])
  const [ready, setReady] = useState(false)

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
      // Phones: a flatter fly-in that settles top-down: easier to read on a small screen, and a
      // tilted view would need far-off tiles that load slowly on mobile data
      const phone = window.matchMedia("(max-width: 767px)").matches
      const instance = new MapGL({
        container: el,
        style: STYLE_URL,
        center: VADODARA,
        zoom: motion ? 10.6 : 12,
        pitch: motion ? (phone ? 30 : 55) : 0,
        bearing: motion ? -18 : 0,
        cooperativeGestures: true,
        attributionControl: { compact: true },
      })
      map = instance
      instance.addControl(new NavigationControl({ showCompass: false }), "top-right")
      instance.on("style.load", () => applyPalette(instance))
      instance.on("load", () => {
        setReady(true)
        // MapLibre opens the compact credit on narrow screens, covering the map; start it closed
        const attrib = el.querySelector(".maplibregl-ctrl-attrib")
        attrib?.classList.remove("maplibregl-compact-show")
        attrib?.removeAttribute("open")
        const bounds = new LngLatBounds()
        const pinned = locations.filter((l) => l.geo)
        for (const l of pinned) {
          const a = document.createElement("a")
          a.href = l.directions ?? `https://www.google.com/maps/dir/?api=1&destination=${l.geo!.lat},${l.geo!.lng}`
          a.target = "_blank"
          a.rel = "noreferrer"
          a.className = "dpg-pin"
          a.setAttribute("aria-label", `Directions to ${l.name}${l.area ? `, ${l.area}` : ""} in Google Maps (opens in a new tab)`)
          const name = document.createElement("span")
          name.className = "dpg-pin__name"
          name.textContent = l.name
          const badge = document.createElement("span")
          badge.className = "dpg-pin__badge"
          badge.textContent = String(l.number)
          a.append(name, badge)
          a.addEventListener("mouseenter", () => activeRef.current?.(l.slug))
          a.addEventListener("focus", () => activeRef.current?.(l.slug))
          markerMap.set(l.slug, new MarkerGL({ element: a, anchor: "bottom" }).setLngLat([l.geo!.lng, l.geo!.lat]).addTo(instance))
          bounds.extend([l.geo!.lng, l.geo!.lat])
        }
        // Cinematic settle: from a tilted overview down to the pins (or the city centre)
        const fit = pinned.length > 1 ? instance.cameraForBounds(bounds, { padding: 90, maxZoom: 14 }) : undefined
        const only = pinned[0]?.geo
        const camera = {
          center: fit?.center ?? (pinned.length === 1 && only ? ([only.lng, only.lat] as [number, number]) : VADODARA),
          zoom: fit?.zoom ?? (pinned.length === 1 ? zoomSingle : 12.2),
          bearing: 0,
        }
        if (motion) instance.flyTo({ ...camera, pitch: phone ? 0 : 35, duration: phone ? 2400 : 3200, curve: 1.3 })
        else instance.jumpTo({ ...camera, pitch: 0 })
      })
    }

    // Load MapLibre only when the map is close to the screen (and visible: hidden showcases wait)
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
  }, [locations, zoomSingle])

  // Highlight the active pin
  useEffect(() => {
    markers.current.forEach((m, slug) => m.getElement().classList.toggle("is-active", slug === active))
  }, [active, ready])

  return (
    <div
      ref={box}
      role="region"
      aria-label={label}
      className={cn("jaali-texture relative overflow-hidden rounded-sm border border-border bg-secondary", className)}
    >
      {!ready && (
        <p className="absolute inset-0 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <MapIcon className="size-4" aria-hidden /> Loading map of Vadodara…
        </p>
      )}
    </div>
  )
}
