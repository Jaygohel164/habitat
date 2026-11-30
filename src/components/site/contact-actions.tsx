import Link from "next/link"
import { PhoneIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Phone bottom bar: one big "Call to book a visit". Enquiries are by phone only.
 * Until the owner's number is set, it scrolls to the Contact section instead.
 */
export function MobileActionBar({ phone }: { phone: string | null }) {
  const cls =
    "flex min-h-14 flex-1 items-center justify-center gap-2 bg-primary text-base font-medium text-primary-foreground transition-colors hover:bg-primary-active focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
  return (
    <nav aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border bg-card pb-[env(safe-area-inset-bottom)] md:hidden">
      {phone ? (
        <a href={`tel:${phone}`} className={cls}>
          <PhoneIcon className="size-5" aria-hidden />
          Call to book a visit
        </a>
      ) : (
        <Link href="/#contact" className={cn(cls)}>
          <PhoneIcon className="size-5" aria-hidden />
          Call to book a visit
        </Link>
      )}
    </nav>
  )
}
