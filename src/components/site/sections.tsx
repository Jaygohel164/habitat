import {
  AirVent,
  Bath,
  BedDouble,
  BatteryCharging,
  BookOpen,
  Cctv,
  CheckIcon,
  CircleHelpIcon,
  CookingPot,
  Droplets,
  GlassWater,
  LampDesk,
  LockKeyhole,
  PhoneIcon,
  PlusIcon,
  Receipt,
  Refrigerator,
  Shirt,
  ShowerHead,
  Sparkles,
  SquareParking,
  Users,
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
        "relative scroll-mt-20 py-16 md:py-36",
        tone === "band" && "bg-secondary",
        tone === "indigo" && "dark bg-background text-foreground",
        className
      )}
    >
      {tone === "indigo" && <div aria-hidden className="jaali-texture-light pointer-events-none absolute inset-0 opacity-60" />}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-10 grid gap-5 md:mb-20 md:gap-6 md:grid-cols-12">
          <div className="flex flex-col gap-5 md:col-span-8">
            {eyebrow && (
              <p className="flex items-center gap-3 text-sm font-medium tracking-wide text-primary-active">
                <JaaliDivider className="h-3.5" tone={tone === "indigo" ? "sandstone" : "terracotta"} />
                {eyebrow}
              </p>
            )}
            <SplitHeading id={id ? `${id}-title` : undefined} className="text-[clamp(2rem,4.2vw,3.6rem)]">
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

/**
 * One card per room type (2 / 3 / 4 sharing…): rent first, then deposit, what the room
 * includes and availability, with its own call button. Shows nothing the owner hasn't given.
 */
export function RoomCards({ rows, phone }: { rows: RoomType[]; phone: string | null }) {
  if (!rows.length) {
    return (
      <Placeholder inline={false}>
        Room types (single / double / triple sharing…), rent, deposit and beds available, from the owner
      </Placeholder>
    )
  }
  return (
    <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {rows.map((r) => {
        const features = [
          r.ac == null ? null : { Icon: AirVent, text: r.ac ? "AC" : "Non-AC" },
          r.bathroom && { Icon: Bath, text: `${r.bathroom === "attached" ? "Attached" : "Shared"} bathroom` },
          ...(r.furnishing ?? []).map((f) => ({ Icon: CheckIcon, text: f })),
        ].filter((f): f is { Icon: LucideIcon; text: string } => Boolean(f))
        return (
          <li key={r.id} className="flex flex-col gap-6 rounded-sm border border-border bg-card p-6 md:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h5 className="type-display text-xl">{r.label}</h5>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Users className="size-4" aria-hidden />
                  {r.occupants} {r.occupants === 1 ? "person" : "people"} per room
                </p>
              </div>
              {r.availability ? (
                <Badge variant={r.availability === "full" ? "outline" : "default"}>
                  {availabilityLabel[r.availability]}
                  {r.bedsAvailable != null && r.availability !== "full" ? `: ${r.bedsAvailable} beds` : ""}
                </Badge>
              ) : (
                <Placeholder>Availability</Placeholder>
              )}
            </div>

            <dl className="grid grid-cols-2 gap-4 border-y border-border py-5">
              <div>
                <dt className="text-xs text-muted-foreground">Rent / month</dt>
                <dd className="mt-1">
                  {r.rentPerMonth != null ? (
                    <span className="type-display text-2xl tabular-nums">{formatINR(r.rentPerMonth)}</span>
                  ) : (
                    <Placeholder>₹ to confirm</Placeholder>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">Deposit</dt>
                <dd className="mt-1 tabular-nums">{r.deposit != null ? formatINR(r.deposit) : <Placeholder>₹ to confirm</Placeholder>}</dd>
              </div>
            </dl>

            {features.length ? (
              <ul className="flex flex-wrap gap-2" aria-label="In this room">
                {features.map(({ Icon, text }) => (
                  <li key={text}>
                    <Badge variant="secondary" className="gap-1.5">
                      <Icon aria-hidden />
                      {text}
                    </Badge>
                  </li>
                ))}
              </ul>
            ) : (
              <Placeholder>AC · bathroom · furniture</Placeholder>
            )}
            {r.notes && <p className="text-sm text-muted-foreground">{r.notes}</p>}

            <a
              href={phone ? `tel:${phone}` : "/#contact"}
              className={cn(buttonVariants({ variant: r.availability === "full" ? "outline" : "default", size: "lg" }), "mt-auto w-full")}
            >
              <PhoneIcon data-icon="inline-start" aria-hidden />
              {r.availability === "full" ? "Call to join the waitlist" : "Call about this room"}
            </a>
          </li>
        )
      })}
    </ul>
  )
}

// ------------------------------------------------------------------ facilities

const icons: Record<string, LucideIcon> = {
  Utensils, Wifi, AirVent, Sparkles, WashingMachine, BatteryCharging, ShowerHead, GlassWater, Cctv, SquareParking, BookOpen, Refrigerator,
  BedDouble, Shirt, LampDesk, Bath, LockKeyhole, CookingPot, Droplets, Receipt,
}

/**
 * Facility tiles. Only what the owner has listed is shown; nothing is assumed.
 * `included`: true = in rent, false = extra cost; null (owner listed it, said nothing about cost)
 * and undefined (general list) show no cost line, rather than "to confirm" on every tile.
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
    inc === true ? { text: "Included in rent", Icon: CheckIcon } : inc === false ? { text: "At extra cost", Icon: PlusIcon } : null
  const tiles = (list: typeof items) => (
    <ul className="grid grid-cols-2 border-t border-l border-border md:grid-cols-4">
      {list.map((a) => {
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
  // "In your room" and "Shared at the PG", each only when the owner listed something for it
  const groups = [
    { title: "In your room", list: items.filter((a) => a.scope === "room") },
    { title: "Shared at the PG", list: items.filter((a) => a.scope !== "room") },
  ].filter((g) => g.list.length)
  if (groups.length === 1) return tiles(groups[0].list)
  return (
    <div className="flex flex-col gap-10">
      {groups.map((g) => (
        <div key={g.title}>
          <h5 className="type-display mb-4 text-lg">{g.title}</h5>
          {tiles(g.list)}
        </div>
      ))}
    </div>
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
                <dd className="type-display text-5xl md:text-6xl">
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
          <p className="type-display text-3xl tabular-nums">{r.time}</p>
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
