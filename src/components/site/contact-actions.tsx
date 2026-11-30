import Link from "next/link"
import { CalendarCheckIcon, MessageCircleIcon, PhoneIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { whatsappHref } from "@/lib/content"

/**
 * Phone bottom bar: the three things a PG enquirer does.
 * Pass a property's own numbers on its page so calls reach the right manager.
 * Call / WhatsApp show disabled until the owner's numbers are set.
 */
export function MobileActionBar({ phone, whatsapp, name }: { phone: string | null; whatsapp: string | null; name: string }) {
  const item =
    "flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50"
  const off = "text-muted-foreground/60"
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      {phone ? (
        <a href={`tel:${phone}`} className={item}>
          <PhoneIcon className="size-5" aria-hidden />
          Call
        </a>
      ) : (
        <span className={cn(item, off)} aria-disabled title="Phone number to be added">
          <PhoneIcon className="size-5" aria-hidden />
          Call
        </span>
      )}
      {whatsapp ? (
        <a href={whatsappHref(whatsapp, `Hi, I'm interested in a room at ${name}.`)} className={item}>
          <MessageCircleIcon className="size-5" aria-hidden />
          WhatsApp
        </a>
      ) : (
        <span className={cn(item, off)} aria-disabled title="WhatsApp number to be added">
          <MessageCircleIcon className="size-5" aria-hidden />
          WhatsApp
        </span>
      )}
      <Link href="/#enquire" className={cn(item, "bg-primary text-primary-foreground")}>
        <CalendarCheckIcon className="size-5" aria-hidden />
        Book a visit
      </Link>
    </nav>
  )
}
