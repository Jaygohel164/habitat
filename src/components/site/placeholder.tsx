import { cn } from "@/lib/utils"

/**
 * Visible marker for content the client has not supplied yet.
 * Search the codebase for <Placeholder to find every gap before launch.
 */
export function Placeholder({
  children,
  className,
  inline = true,
}: {
  children: React.ReactNode
  className?: string
  inline?: boolean
}) {
  const Tag = inline ? "span" : "div"
  return (
    <Tag
      data-placeholder=""
      className={cn(
        "rounded-sm border border-dashed border-muted-foreground/50 bg-muted/60 px-1.5 py-0.5 text-muted-foreground",
        inline ? "inline-block text-[0.85em]" : "block p-4 text-sm",
        className
      )}
    >
      {children}
    </Tag>
  )
}

/** Reserved frame for a real photograph (client shoot). Keeps layout stable (no CLS). */
export function PhotoSlot({
  label,
  className,
  ratio = "4/3",
}: {
  label: string
  className?: string
  ratio?: "4/3" | "3/2" | "1/1" | "16/9" | "4/5"
}) {
  return (
    <div
      data-placeholder=""
      role="img"
      aria-label={`Photo to come: ${label}`}
      style={{ aspectRatio: ratio }}
      className={cn(
        "relative flex w-full items-end overflow-hidden rounded-sm bg-secondary",
        "bg-[repeating-linear-gradient(135deg,transparent_0_14px,rgb(51_50_49/4%)_14px_15px)]",
        className
      )}
    >
      <span className="m-3 rounded-sm bg-background/85 px-2 py-1 text-xs text-muted-foreground">
        Photo: {label}
      </span>
    </div>
  )
}
