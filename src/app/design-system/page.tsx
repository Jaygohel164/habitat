import type { Metadata } from "next"

import { ArchFrame, JaaliDivider, LatticeReveal } from "@/components/brand/jaali"
import { Photo, Placeholder } from "@/components/site/placeholder"
import { RoomCards, Section } from "@/components/site/sections"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { RoomType } from "@/content/model"

export const metadata: Metadata = { title: "Design system" }

const colors = [
  { name: "Notebook paper", token: "--background", hex: "#FBFBF7", note: "Ground, faint rules · ink 14.2:1" },
  { name: "Highlighter", token: "--secondary", hex: "#FFF3A3", note: "Life band · ink 13.1:1" },
  { name: "Card", token: "--card", hex: "#FFFFFF", note: "PG cards, polaroids" },
  { name: "Ink", token: "--foreground", hex: "#1A2550", note: "Text" },
  { name: "Muted ink", token: "--muted-foreground", hex: "#36406A", note: "9.7:1 on paper" },
  { name: "Ballpoint blue", token: "--primary", hex: "#1F3A93", note: "Actions · white 10.1:1; the ending" },
  { name: "Highlight", token: "--highlight", hex: "#FFF06A", note: "Heading marks, tape · on blue 8.6:1" },
  { name: "Margin red", token: "--margin", hex: "#E05D5D", note: "Notebook margin line (decoration)" },
]

const sampleRooms: RoomType[] = [
  { id: "single", label: "Single sharing", occupants: 1, rentPerMonth: 12000, deposit: 12000, availability: "few-left", bedsAvailable: 2, ac: true, bathroom: "attached", furnishing: ["Bed", "Wardrobe", "Study table"], notes: null },
  { id: "double", label: "Double sharing", occupants: 2, rentPerMonth: 9000, deposit: 9000, availability: "available", bedsAvailable: 4, ac: true, bathroom: "shared", furnishing: null, notes: null },
  { id: "triple", label: "Triple sharing", occupants: 3, rentPerMonth: 7500, deposit: 7500, availability: "full", bedsAvailable: 0, ac: false, bathroom: "shared", furnishing: null, notes: null },
]

export default function DesignSystemPage() {
  return (
    <Section title="Dwarkesh PG design system" eyebrow="Theme · Notebook" intro="A student\u2019s ruled notebook: paper, ballpoint blue, highlighter marks and taped-in polaroids; Space Grotesk, Kalam handwriting and Hind Vadodara.">
      <h3 className="mb-6 text-3xl">Colour</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {colors.map((c) => (
          <li key={c.token} className="overflow-hidden rounded-sm border border-border bg-card">
            <div className="h-24" style={{ background: c.hex }} />
            <div className="flex flex-col gap-0.5 p-4 text-sm">
              <span className="font-medium">{c.name}</span>
              <code className="text-muted-foreground">{c.hex} · {c.token}</code>
              <span className="text-muted-foreground">{c.note}</span>
            </div>
          </li>
        ))}
      </ul>

      <h3 className="mt-20 mb-6 text-3xl">Type</h3>
      <dl className="flex flex-col divide-y divide-border border-y border-border">
        {[
          ["Wordmark · Display 600", "wordmark text-7xl font-semibold tracking-[-0.03em]", "Dwarkesh PG"],
          ["Section · Space Grotesk 700", "type-display text-5xl", "5 PGs across Vadodara."],
          ["Title · Space Grotesk 600", "type-display text-2xl", "Double sharing"],
          ["Tagline · Kalam 700", "font-hand text-4xl font-bold text-primary", "Your comfort zone, away from your hometown."],
          ["Lead · Space Grotesk 500", "font-heading text-3xl leading-snug font-medium", "Moving to Vadodara shouldn’t feel like checking into a hostel."],
          ["Lead · Hind Vadodara", "text-lg text-muted-foreground", "Rooms, prices, food and photos for every location."],
          ["Body · Hind Vadodara 16px", "text-base", "Body text and forms are set in Hind Vadodara, a typeface named after the city."],
        ].map(([label, cls, sample]) => (
          <div key={label} className="grid gap-2 py-5 md:grid-cols-[200px_1fr] md:items-baseline">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className={cls}>{sample}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-20 mb-6 text-3xl">Motif & motion</h3>
      <div className="grid gap-8 md:grid-cols-3">
        <ArchFrame className="aspect-[4/5] bg-secondary">
          <Photo label="arch frame + lattice reveal" />
          <LatticeReveal cols={5} rows={6} trigger="scroll" />
        </ArchFrame>
        <div className="jaali-texture flex aspect-[4/5] items-end rounded-sm bg-secondary p-4 text-sm text-muted-foreground">Lattice texture</div>
        <div className="flex flex-col justify-center gap-6">
          <JaaliDivider />
          <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
            <li>Hero: arch opens to full screen on scroll (desktop)</li>
            <li>Photos: lattice or wipe reveals</li>
            <li>Headings: words fill in as you scroll</li>
            <li>Numbers: count up (real figures only)</li>
            <li>All motion off with reduced-motion</li>
          </ul>
        </div>
      </div>

      <h3 className="mt-20 mb-6 text-3xl">Actions & inputs</h3>
      <div className="flex flex-wrap items-center gap-3">
        <Button size="lg">Book a visit</Button>
        <Button size="lg" variant="outline">See locations</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Badge>Few beds left</Badge>
        <Badge variant="secondary">Boys</Badge>
        <Badge variant="outline">Full: join waitlist</Badge>
        <Placeholder>Awaiting the owner</Placeholder>
      </div>
      <div className="mt-6 max-w-sm">
        <Input className="h-11" placeholder="Inputs are 44px tall" aria-label="Example input" />
      </div>

      <h3 className="mt-20 mb-6 text-3xl">Room cards</h3>
      {/* In a PG showcase the cards sit under an h4 ("Rooms & prices"); keep that order here */}
      <h4 className="sr-only">Rooms &amp; prices (sample)</h4>
      <RoomCards rows={sampleRooms} phone={null} />
      <p className="mt-3 text-sm text-muted-foreground">Sample numbers for layout only, not Dwarkesh PG&apos;s prices.</p>
    </Section>
  )
}
