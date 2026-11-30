import { cn } from "@/lib/utils"

/**
 * "Permanent Goodvibes" with each word's first letter picked out, so the phrase visibly
 * spells the initials beside the wordmark (P·G). `stacked` puts one word per line.
 */
export function BrandMeaning({
  text,
  stacked = false,
  initialClassName = "text-primary",
  className,
}: {
  text: string
  stacked?: boolean
  initialClassName?: string
  className?: string
}) {
  const words = text.trim().split(/\s+/)
  return (
    <span className={cn("font-sans font-semibold tracking-[0.18em] uppercase", stacked ? "flex flex-col" : "inline", className)}>
      {words.map((w, i) => (
        <span key={i} className={stacked ? "block" : undefined}>
          <span className={initialClassName}>{w.charAt(0)}</span>
          {w.slice(1)}
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  )
}

/** "Comfort · Care · Community", separated by the lattice diamond. */
export function BrandValues({ values, className }: { values: string[]; className?: string }) {
  if (!values.length) return null
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium tracking-wide", className)}>
      {values.map((v, i) => (
        <li key={v} className="flex items-center gap-3">
          {i > 0 && (
            <svg aria-hidden viewBox="0 0 24 24" className="size-2.5 text-primary" fill="currentColor">
              <path d="M12 1 23 12 12 23 1 12Z" />
            </svg>
          )}
          {v}
        </li>
      ))}
    </ul>
  )
}
