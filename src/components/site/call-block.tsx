import { PhoneIcon } from "lucide-react"

import { Placeholder } from "@/components/site/placeholder"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"

/** "+919876543210" → "+91 98765 43210" (Indian mobile grouping); other formats unchanged. */
export function formatPhone(phone: string) {
  const d = phone.replace(/[^\d+]/g, "")
  const m = d.match(/^(\+91)?(\d{5})(\d{5})$/)
  return m ? `${m[1] ? "+91 " : ""}${m[2]} ${m[3]}` : phone
}

/**
 * Visits and enquiries are by phone only (the owner prefers calls; no forms or email to
 * maintain). The number is set large and dials when tapped.
 */
export function CallBlock({
  phone,
  hours,
  subject,
  className,
}: {
  phone: string | null
  hours: string | null
  /** e.g. "Race Course": used in the button's accessible name */
  subject?: string
  className?: string
}) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      {phone ? (
        <>
          <a
            href={`tel:${phone}`}
            className="w-fit rounded-sm font-hand font-bold text-[clamp(2.6rem,6.5vw,5rem)] leading-none tabular-nums underline decoration-1 underline-offset-[0.18em] transition-colors hover:text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            {formatPhone(phone)}
          </a>
          <a
            href={`tel:${phone}`}
            aria-label={`Call to book a visit${subject ? ` to ${subject}` : ""}`}
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-fit")}
          >
            <PhoneIcon data-icon="inline-start" aria-hidden />
            Call to book a visit
          </a>
        </>
      ) : (
        <Placeholder inline={false}>Phone number for visits and enquiries, from the owner</Placeholder>
      )}
      <p className="text-muted-foreground">
        {hours ? `Calls answered ${hours}.` : <Placeholder>Calling / visiting hours</Placeholder>}
      </p>
    </div>
  )
}
