import { BriefcaseBusiness, CheckIcon, GraduationCap, Users } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { PhotoStrip } from "@/components/site/photo-strip"
import { Placeholder } from "@/components/site/placeholder"
import type { GalleryCategory, GalleryImage } from "@/content/model"

/** Pick photos for the collage: living spaces first, then a bedroom, then the kitchen. */
export function lifePhotos(all: GalleryImage[]): (GalleryImage | undefined)[] {
  const order: GalleryCategory[] = ["common", "common", "room", "kitchen"]
  const used = new Set<string>()
  return order.map((cat) => {
    const img = all.find((g) => g.category === cat && !used.has(g.src))
    if (img) used.add(img.src)
    return img
  })
}

const ideas = [
  "Proper living rooms, kitchens and bedrooms, set up for everyday life.",
  "A comfortable place to come back to in a new city, far from your hometown.",
  "Made for students and working bachelors who want to live in comfort.",
]

/** Who Dwarkesh PG is for (owner's brief: bachelors, working people and full-time students). */
const audiences = [
  {
    Icon: GraduationCap,
    title: "Students",
    text: "Studying full time? Come back from college to a comfortable room and a calm, quiet place, so your days can go into your studies.",
  },
  {
    Icon: BriefcaseBusiness,
    title: "Working bachelors",
    text: "New job in Vadodara? Skip the hunt for a flat and its set-up. Move into a PG that's ready to live in, and come back after work to a place that feels like yours.",
  },
  {
    Icon: Users,
    title: "Anyone starting out",
    text: "Interns, trainees, anyone new to the city: if you want real comfort rather than a hostel bed, you're welcome at Dwarkesh PG.",
  },
]

/**
 * "Life at Dwarkesh PG": the owner's positioning (the comfort of your own place, not a hostel;
 * never "home", which reads as renting a whole house), told with real photos of the PGs.
 * Daily-life specifics come from the owner.
 */
export function LifeSection({ photos }: { photos: (GalleryImage | undefined)[] }) {
  return (
    <div className="flex flex-col gap-16 md:gap-20">
      <p className="max-w-3xl font-heading text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug font-medium">
        Moving to Vadodara for college or work shouldn&apos;t feel like checking into a hostel. Every Dwarkesh PG is set up for
        comfortable everyday living, so your room feels like yours from the first day.
      </p>

      {/* Real rooms, taped in like polaroids */}
      <PhotoStrip photos={photos} labels={labels} />

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <ul className="flex flex-col lg:col-span-5">
          {ideas.map((t) => (
            <li key={t} className="flex gap-3 border-b border-foreground/15 py-4 text-lg">
              <CheckIcon className="mt-1 size-5 shrink-0 text-primary" strokeWidth={2.5} aria-hidden />
              {t}
            </li>
          ))}
          <li className="py-4">
            <Placeholder inline={false}>
              What everyday life here includes: meals, housekeeping, the people you live with. From the owner
            </Placeholder>
          </li>
        </ul>

        {/* Who it's for */}
        <div className="lg:col-span-7">
          <h3 className="mb-6 text-[clamp(1.6rem,3vw,2.4rem)]">Who it&apos;s for</h3>
          <Reveal className="grid gap-4 sm:grid-cols-3">
            {audiences.map(({ Icon, title, text }) => (
              <div
                key={title}
                data-reveal=""
                className="flex flex-col gap-3 rounded-md border border-border bg-card p-5 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
              >
                <Icon className="size-7 text-primary" strokeWidth={1.75} aria-hidden />
                <h4 className="type-display text-lg">{title}</h4>
                <p className="text-muted-foreground">{text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </div>
  )
}

/** Handwritten labels for the four photos lifePhotos() picks (living spaces, a bedroom, the kitchen). */
const labels = ["Living room", "Common area", "Bedroom", "Kitchen"]
