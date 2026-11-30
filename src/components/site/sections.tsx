import { CheckIcon, CircleHelpIcon, PlusIcon } from "lucide-react"

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Placeholder } from "@/components/site/placeholder"
import { formatINR, type Amenity, type Faq, type NearbyPlace, type SharingType } from "@/content/site"
import { cn } from "@/lib/utils"

/** Consistent section frame: one idea per section, equal edges. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className,
}: {
  id?: string
  eyebrow?: string
  title: string
  intro?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={cn("scroll-mt-20 py-20 md:py-28", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 flex max-w-2xl flex-col gap-4">
          {eyebrow && <p className="text-sm font-medium text-primary">{eyebrow}</p>}
          <h2 id={id ? `${id}-title` : undefined} className="text-4xl leading-tight md:text-5xl">
            {title}
          </h2>
          {intro && <div className="text-lg text-muted-foreground">{intro}</div>}
        </header>
        {children}
      </div>
    </section>
  )
}

const availabilityLabel = {
  available: "Available",
  "few-left": "Few beds left",
  full: "Full: join waitlist",
} as const

/** Price clarity table: rent, deposit and availability per sharing type. */
export function PriceTable({ rows }: { rows: SharingType[] }) {
  return (
    <div className="overflow-hidden rounded-sm border border-border bg-card">
      <table className="w-full text-left">
        <caption className="sr-only">Monthly rent and deposit by room sharing type</caption>
        <thead className="hidden bg-secondary text-sm text-muted-foreground md:table-header-group">
          <tr>
            <th scope="col" className="px-6 py-4 font-medium">Room</th>
            <th scope="col" className="px-6 py-4 font-medium">Rent / month</th>
            <th scope="col" className="px-6 py-4 font-medium">Deposit</th>
            <th scope="col" className="px-6 py-4 font-medium">Availability</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map((r) => (
            <tr key={r.id} className="grid grid-cols-2 gap-x-4 gap-y-2 p-5 md:table-row md:p-0">
              <th scope="row" className="col-span-2 text-left font-normal md:px-6 md:py-5">
                <span className="font-heading text-2xl">{r.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {r.occupants} {r.occupants === 1 ? "person" : "people"} per room
                </span>
              </th>
              <td className="md:px-6 md:py-5">
                <span className="block text-xs text-muted-foreground md:hidden">Rent / month</span>
                {r.rentPerMonth != null ? (
                  <span className="text-xl tabular-nums">{formatINR(r.rentPerMonth)}</span>
                ) : (
                  <Placeholder>₹ to confirm</Placeholder>
                )}
              </td>
              <td className="md:px-6 md:py-5">
                <span className="block text-xs text-muted-foreground md:hidden">Deposit</span>
                {r.deposit != null ? (
                  <span className="tabular-nums">{formatINR(r.deposit)}</span>
                ) : (
                  <Placeholder>₹ to confirm</Placeholder>
                )}
              </td>
              <td className="col-span-2 md:px-6 md:py-5">
                {r.availability ? (
                  <Badge variant={r.availability === "full" ? "outline" : "secondary"}>
                    {availabilityLabel[r.availability]}
                  </Badge>
                ) : (
                  <Placeholder>Availability</Placeholder>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** "What's included vs. what costs extra": the honest split enquirers look for. */
export function IncludedList({ items }: { items: Amenity[] }) {
  const groups = [
    { key: "inc", title: "Included in rent", icon: CheckIcon, items: items.filter((i) => i.included === true) },
    { key: "extra", title: "Available at extra cost", icon: PlusIcon, items: items.filter((i) => i.included === false) },
    { key: "tbc", title: "To confirm with the owner", icon: CircleHelpIcon, items: items.filter((i) => i.included === null) },
  ].filter((g) => g.items.length > 0)

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {groups.map((g) => (
        <div key={g.key} className="flex flex-col gap-4 rounded-sm border border-border bg-card p-6">
          <h3 className="font-sans text-sm font-medium text-muted-foreground">{g.title}</h3>
          <ul className="flex flex-col gap-3">
            {g.items.map((i) => (
              <li key={i.id} className="flex items-center gap-3 text-base">
                <g.icon className="size-4 shrink-0 text-primary" aria-hidden />
                {i.label}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

const kindLabel: Record<NearbyPlace["kind"], string> = {
  college: "College",
  office: "Office hub",
  transit: "Metro / bus",
  essentials: "Market & medical",
}

/** "Walk to": commute times set large, the decision-making fact for a PG. */
export function WalkTo({ places }: { places: NearbyPlace[] }) {
  return (
    <ul className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {places.map((p) => (
        <li key={p.id} className="flex flex-col gap-2 bg-card p-6">
          <span className="text-sm text-muted-foreground">{kindLabel[p.kind]}</span>
          <span className="font-heading text-5xl tabular-nums">
            {p.minutes ?? "–"}
            <span className="ml-1 font-sans text-base text-muted-foreground">min{p.mode ? ` ${p.mode}` : ""}</span>
          </span>
          <span>{p.name ?? <Placeholder>Place name</Placeholder>}</span>
        </li>
      ))}
    </ul>
  )
}

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <Accordion className="max-w-3xl border-t border-border">
      {items.map((f) => (
        <AccordionItem key={f.id} value={f.id} className="border-border">
          <AccordionTrigger className="py-5 text-left text-lg">{f.question}</AccordionTrigger>
          {/* keepMounted keeps answers in the server HTML (SEO, FAQPage schema, Ctrl+F) */}
          <AccordionContent keepMounted className="pb-5 text-base text-muted-foreground">
            {f.answer ?? <Placeholder>Answer from the client</Placeholder>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
