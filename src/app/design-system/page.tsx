import type { Metadata } from "next"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { PhotoSlot, Placeholder } from "@/components/site/placeholder"
import { PriceTable, Section } from "@/components/site/sections"
import { sharingTypes } from "@/content/site"

export const metadata: Metadata = { title: "Design system" }

const colors = [
  { name: "Ground", token: "--background", hex: "#eeecea", text: "Ink 10.9:1" },
  { name: "Surface", token: "--secondary", hex: "#e4e1dd", text: "Muted text 4.9:1" },
  { name: "Card", token: "--card", hex: "#f7f6f4", text: "Ink 11.9:1" },
  { name: "Ink", token: "--foreground", hex: "#333231", text: "Body + headings" },
  { name: "Muted ink", token: "--muted-foreground", hex: "#625f5b", text: "5.4:1 on ground" },
  { name: "Olive", token: "--primary", hex: "#5c6b54", text: "White text 5.7:1" },
  { name: "Olive pressed", token: "--primary-active", hex: "#4a5744", text: "White text 7.7:1" },
  { name: "Line", token: "--border", hex: "#d6d2cc", text: "Hairlines" },
]

const typeScale = [
  { label: "Display / h1", className: "font-heading text-6xl", sample: "Rooms near the metro" },
  { label: "h2", className: "font-heading text-5xl", sample: "Know what rent covers" },
  { label: "h3", className: "font-heading text-3xl", sample: "Double sharing" },
  { label: "Lead", className: "text-lg text-muted-foreground", sample: "Monthly rent and deposit for each sharing type." },
  { label: "Body 16px", className: "text-base", sample: "Body copy is Work Sans at 16px with 1.5 line height." },
  { label: "Small", className: "text-sm text-muted-foreground", sample: "Helper text and captions for form fields." },
]

export default function DesignSystemPage() {
  return (
    <>
      <Section
        title="Dwarkesh PG design system"
        eyebrow="Draft v0.1 · for review"
        intro="Calm, lived-in, honest. Stone neutrals, one olive action colour, a warm serif for headlines and a plain sans for everything you read or tap."
      >
        <h3 className="mb-6 text-2xl">Colour</h3>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((c) => (
            <li key={c.token} className="overflow-hidden rounded-sm border border-border bg-card">
              <div className="h-24" style={{ background: c.hex }} />
              <div className="flex flex-col gap-0.5 p-4 text-sm">
                <span className="font-medium">{c.name}</span>
                <code className="text-muted-foreground">
                  {c.hex} · {c.token}
                </code>
                <span className="text-muted-foreground">{c.text}</span>
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 mb-6 text-2xl">Type: Vollkorn + Work Sans</h3>
        <dl className="flex flex-col divide-y divide-border border-y border-border">
          {typeScale.map((t) => (
            <div key={t.label} className="grid gap-2 py-5 md:grid-cols-[160px_1fr] md:items-baseline">
              <dt className="text-sm text-muted-foreground">{t.label}</dt>
              <dd className={t.className}>{t.sample}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-16 mb-6 text-2xl">Actions & inputs</h3>
        <div className="flex flex-wrap items-center gap-3">
          <Button size="lg">Book a visit</Button>
          <Button size="lg" variant="outline">
            See rooms & prices
          </Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Text link</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Badge>Available</Badge>
          <Badge variant="secondary">Few beds left</Badge>
          <Badge variant="outline">Full: join waitlist</Badge>
          <Placeholder>Awaiting client content</Placeholder>
        </div>
        <div className="mt-6 max-w-sm">
          <Input className="h-11" placeholder="Input, 44px tall for touch" aria-label="Example input" />
        </div>

        <h3 className="mt-16 mb-6 text-2xl">Price table</h3>
        <PriceTable
          rows={[
            { ...sharingTypes[0], rentPerMonth: 12000, deposit: 12000, availability: "few-left" },
            { ...sharingTypes[1], rentPerMonth: 9000, deposit: 9000, availability: "available" },
            { ...sharingTypes[2], rentPerMonth: 7500, deposit: 7500, availability: "full" },
          ]}
        />
        <p className="mt-3 text-sm text-muted-foreground">
          Sample numbers for layout only. They are not the client&apos;s prices.
        </p>

        <h3 className="mt-16 mb-6 text-2xl">Photo slots</h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <PhotoSlot label="4:5 hero" ratio="4/5" />
          <PhotoSlot label="3:2 room" ratio="3/2" />
          <PhotoSlot label="1:1 detail" ratio="1/1" />
        </div>

        <h3 className="mt-16 mb-6 text-2xl">Rules</h3>
        <ul className="grid max-w-3xl list-disc gap-2 pl-5 text-muted-foreground">
          <li>Text contrast ≥ 4.5:1; visible focus ring on every control; 44px touch targets.</li>
          <li>Semantic tokens only (bg-primary, text-muted-foreground); no raw colours in components.</li>
          <li>Real photographs of the actual property. No stock interiors, no AI images, no captions under photos.</li>
          <li>One main action per screen; subtle hover motion; respects reduced motion; no carousels.</li>
          <li>Nothing about the client is invented. Gaps show as dashed placeholders.</li>
        </ul>
      </Section>
    </>
  )
}
