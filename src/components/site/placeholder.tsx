import Image from "next/image"

import type { GalleryImage } from "@/content/model"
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
        "rounded-sm border border-dashed border-current/40 bg-current/5 px-1.5 py-0.5 opacity-80",
        inline ? "inline-block text-[0.82em] leading-snug" : "block p-4 text-sm",
        className
      )}
    >
      {children}
    </Tag>
  )
}

/** Reserved frame for a real photograph (owner's photos). Fills its parent. */
export function PhotoSlot({ label, className }: { label: string; className?: string }) {
  return (
    <div
      data-placeholder=""
      role="img"
      aria-label={`Photo to come: ${label}`}
      className={cn("jaali-texture relative flex size-full items-end bg-secondary", className)}
    >
      <span className="m-3 rounded-sm bg-background/90 px-2 py-1 text-xs text-muted-foreground">Photo: {label}</span>
    </div>
  )
}

/**
 * A property photo, or its slot until the owner sends one. Always fills its parent,
 * so give the parent a size or aspect ratio (prevents layout shift).
 */
export function Photo({
  image,
  label,
  sizes = "100vw",
  priority = false,
  className,
}: {
  image?: GalleryImage
  label: string
  sizes?: string
  priority?: boolean
  className?: string
}) {
  if (!image) return <PhotoSlot label={label} className={className} />
  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder={image.blurDataURL ? "blur" : "empty"}
      blurDataURL={image.blurDataURL}
      className={cn("object-cover", className)}
      style={image.focal ? { objectPosition: `${image.focal.x * 100}% ${image.focal.y * 100}%` } : undefined}
    />
  )
}
