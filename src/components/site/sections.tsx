import {
  AirVent,
  BatteryCharging,
  BookOpen,
  Cctv,
  CheckIcon,
  CircleHelpIcon,
  GlassWater,
  PlusIcon,
  Refrigerator,
  ShowerHead,
  Sparkles,
  SquareParking,
  Utensils,
  WashingMachine,
  Wifi,
  type LucideIcon,
} from "lucide-react"

import { JaaliDivider } from "@/components/brand/jaali"
import { CountUp, Reveal, SplitHeading } from "@/components/motion/reveal"
import { Placeholder } from "@/components/site/placeholder"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import type { Amenity, Property, RoomType, Stat, Testimonial } from "@/content/model"
import { formatINR } from "@/lib/content"
import { cn } from "@/lib/utils"

// ------------------------------------------------------------------ frame

/** Section frame: eyebrow, a heading that fills in on scroll, optional intro. */
export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  tone = "plain",
  className,
}: {
  id?: string
  eyebrow?: string
  title: string
  intro?: React.ReactNode
  children: React.ReactNode
  tone?: "plain" | "band" | "indigo"
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={id ? `${id}-title` : undefined}
      className={cn(
        "relative scroll-mt-20 py-24 md:py-36",
        tone === "band" && "bg-secondary",
        tone === "indigo" && "dark bg-background text-foreground",
        className
      )}
    >
      {tone === "indigo" && <div aria-hidden className="jaali-texture-light pointer-events-none absolute inset-0 opacity-60" />}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12">
          <div className="flex flex-col gap-5 md:col-span-8">
            {eyebrow && (
              <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-primary-active">
                <JaaliDivider className="h-3.5" tone={tone === "indigo" ? "sandstone" : "terracotta"} />
                {eyebrow}
              </p>
            )}
            <SplitHeading id={id ? `${id}-title` : undefined} className="text-[clamp(2.4rem,5vw,4.25rem)]">
              {title}
            </SplitHeading>
          </div>
          {intro && <div className="self-end text-lg text-muted-foreground md:col-span-4">{intro}</div>}
        </header>
        {children}
      </div>
    </section>
  )
}

// ------------------------------------------------------------------ rooms & prices

const availabilityLabel = { available: "Available", "few-left": "Few beds left", full: "Full: join waitlist" } as const

export function PriceTable({ rows }: { rows: RoomType[] }) {
  if (!rows.length) {
    return (
      <Placeholder inline={false}>
        Room types (single / double / triple sharing…), rent, deposit and beds available, from the owner
      </Placeholder>
    )
  }
  return (
    <div className="border-t border-foreground/80">
      <table className="w-full text-left">
        <caption className="sr-only">Monthly rent and deposit by room sharing type</caption>
        <thead className="hidden text-sm text-muted-foreground md:table-header-group">
          <tr>
            <th scope="col" className="py-4 font-normal">Room</th>
            <th scope="col" className="py-4 font-normal">Rent / month</th>
            <th scope="col" className="py-4 font-normal">Deposit</th>
            <th scope="col" className="py-4 font-normal">Room details</th>
            <th scope="col" className="py-4 font-normal">Availability</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} className="grid grid-cols-2 gap-x-4 gap-y-3 border-b border-border py-6 md:table-row md:py-0">
              <th scope="row" className="col-span-2 font-normal md:py-7 md:pr-6">
                <span className="font-heading text-3xl">{r.label}</span>
                <span className="block text-sm text-muted-foreground">
                  {r.occupants} {r.occupants === 1 ? "person" : "people"} per room
                </span>
              </th>
              <td className="md:py-7">
                <span className="block text-xs text-muted-foreground md:hidden">Rent / month</span>
                {r.rentPerMonth != null ? <span className="font-heading text-3xl tabular-nums">{formatINR(r.rentPerMonth)}</span> : <Placeholder>₹ to confirm</Placeholder>}
              </td>
              <td className="md:py-7">
                <span className="block text-xs text-muted-foreground md:hidden">Deposit</span>
                {r.deposit != null ? <span className="tabular-nums">{formatINR(r.deposit)}</span> : <Placeholder>₹ to confirm</Placeholder>}
              </td>
              <td className="col-span-2 text-sm md:py-7">
                {r.ac == null && r.bathroom == null ? (
                  <Placeholder>AC · bathroom · furniture</Placeholder>
                ) : (
                  <span className="text-muted-foreground">
                    {[r.ac == null ? null : r.ac ? "AC" : "Non-AC", r.bathroom && `${r.bathroom} bathroom`, ...(r.furnishing ?? [])].filter(Boolean).join(" · ")}
                  </span>
                )}
              </td>
              <td className="col-span-2 md:py-7">
                {r.availability ? (
                  <Badge variant={r.availability === "full" ? "outline" : "default"}>
                    {availabilityLabel[r.availability]}
                    {r.bedsAvailable != null && r.availability !== "full" ? `: ${r.bedsAvailable} beds` : ""}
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

// ------------------------------------------------------------------ facilities

const icons: Record<string, LucideIcon> = {
  Utensils, Wifi, AirVent, Sparkles, WashingMachine, BatteryCharging, ShowerHead, GlassWater, Cctv, SquareParking, BookOpen, Refrigerator,
}

/**
 * Facility tiles. Only what the owner has listed is shown; nothing is assumed.
 * `included`: true = in rent, false = extra cost, null = offered, cost to confirm, undefined = general list.
 */
export function FacilityGrid({
  items,
  emptyText = "Facilities at this PG, from the owner",
}: {
  items: (Amenity & { included?: boolean | null; note?: string })[]
  emptyText?: string
}) {
  if (!items.length) return <Placeholder inline={false}>{emptyText}</Placeholder>
  const state = (inc: boolean | null | undefined) =>
    inc === undefined
      ? null
      : inc === true
        ? { text: "Included in rent", Icon: CheckIcon }
        : inc === false
          ? { text: "At extra cost", Icon: PlusIcon }
          : { text: "Cost to confirm", Icon: CircleHelpIcon }
  return (
    <ul className="grid grid-cols-2 border-t border-l border-border md:grid-cols-4">
      {items.map((a) => {
        const Icon = icons[a.icon] ?? CircleHelpIcon
        const s = state(a.included)
        return (
          <li key={a.id} className="group flex min-h-40 flex-col justify-between gap-6 border-r border-b border-border p-5 transition-colors duration-500 hover:bg-card md:p-7">
            <Icon className="size-7 text-primary transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} aria-hidden />
            <div className="flex flex-col gap-1">
              <span className="font-heading text-2xl">{a.label}</span>
              {s && (
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <s.Icon className="size-3.5" aria-hidden />
                  {s.text}
                </span>
              )}
              {a.note && <span className="text-sm text-muted-foreground">{a.note}</span>}
            </div>
          </li>
        )
      })}
    </ul>
  )
}

// ------------------------------------------------------------------ why

export function WhyUs({ stats, reasons }: { stats: Stat[]; reasons: (string | null)[] }) {
  return (
    <div className="grid gap-16 md:grid-cols-12">
      <div className="md:col-span-5">
        {stats.length ? (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10">
            {stats.map((s) => (
              <div key={s.id} className="flex flex-col-reverse gap-1">
                <dt className="text-sm text-muted-foreground">{s.label}</dt>
                <dd className="font-heading text-6xl md:text-7xl">
                  <CountUp value={s.value!} suffix={s.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <Placeholder inline={false}>Residents hosted, years running: these count up here once the owner confirms the real numbers.</Placeholder>
        )}
      </div>
      <Reveal className="flex flex-col md:col-span-7">
        {reasons.map((r, i) => (
          <div key={i} data-reveal="" className="flex gap-6 border-t border-border py-7 first:border-t-0 first:pt-0">
            <svg aria-hidden viewBox="0 0 24 24" className="mt-2 size-5 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 1 23 12 12 23 1 12Z" />
              <path d="M12 7 17 12 12 17 7 12Z" />
            </svg>
            <p className="font-heading text-3xl leading-tight">{r ?? <Placeholder>A reason to choose Dwarkesh PG, from the owner</Placeholder>}</p>
          </div>
        ))}
      </Reveal>
    </div>
  )
}

// ------------------------------------------------------------------ a day here (only with owner data)

export function DayHere({ schedule }: { schedule: NonNullable<Property["schedule"]> }) {
  return (
    <ol className="grid gap-px overflow-hidden rounded-sm border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
      {schedule.map((r, i) => (
        <li key={i} className="flex min-h-40 flex-col justify-end gap-2 bg-background p-6">
          <p className="font-heading text-5xl tabular-nums">{r.time}</p>
          <p className="text-lg">{r.label}</p>
        </li>
      ))}
    </ol>
  )
}

// ------------------------------------------------------------------ reviews / faq

export function Reviews({ items, googleUrl }: { items: Testimonial[]; googleUrl: string | null }) {
  if (!items.length) return null
  return (
    <div className="grid gap-12 md:grid-cols-2">
      {items.map((t) => (
        <figure key={t.id} className="flex flex-col gap-6 border-t border-border pt-8">
          <blockquote className="font-heading text-3xl leading-snug">“{t.quote}”</blockquote>
          <figcaption className="text-muted-foreground">
            {t.name}
            {t.role ? `, ${t.role}` : ""}
            {t.sourceUrl && (
              <a className="ml-2 underline underline-offset-4" href={t.sourceUrl} target="_blank" rel="noreferrer">
                {t.source === "google" ? "on Google" : "source"}
              </a>
            )}
          </figcaption>
        </figure>
      ))}
      {googleUrl && (
        <a href={googleUrl} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "outline" })}>
          Read all reviews on Google
        </a>
      )}
    </div>
  )
}

export function FaqList({ items }: { items: { id: string; question: string; answer: string | null }[] }) {
  return (
    <Accordion className="max-w-3xl border-t border-border">
      {items.map((f) => (
        <AccordionItem key={f.id} value={f.id} className="border-border">
          <AccordionTrigger className="py-6 text-left font-heading text-2xl font-medium">{f.question}</AccordionTrigger>
          {/* keepMounted keeps answers in the server HTML (SEO, FAQPage schema, Ctrl+F) */}
          <AccordionContent keepMounted className="pb-6 text-lg text-muted-foreground">
            {f.answer ?? <Placeholder>Answer from the owner</Placeholder>}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
