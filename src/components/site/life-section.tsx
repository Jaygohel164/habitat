import { BriefcaseBusiness, GraduationCap, Users } from "lucide-react"

import { ClipReveal, Reveal } from "@/components/motion/reveal"
import { Photo, Placeholder } from "@/components/site/placeholder"
import type { GalleryCategory, GalleryImage } from "@/content/model"
import { cn } from "@/lib/utils"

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
  "Living rooms, kitchens and bedrooms you would be happy to live in, not dormitory halls.",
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
  const [a, b, c, d] = photos
  const frame = "relative overflow-hidden rounded-sm bg-secondary"
  return (
    <div className="flex flex-col gap-20">
      <div className="grid gap-12 md:grid-cols-12 md:gap-16">
        <div className="flex flex-col gap-8 md:col-span-5">
          <p className="font-heading text-[clamp(1.5rem,2.6vw,2.1rem)] leading-snug">
            Moving to Vadodara for college or work shouldn&apos;t feel like checking into a hostel. Every Dwarkesh PG is set up
            for comfortable everyday living, so your room feels like yours from the first day.
          </p>
          <ul className="flex flex-col border-t border-border">
            {ideas.map((t) => (
              <li key={t} className="flex gap-4 border-b border-border py-5 text-lg">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className="mt-1 size-4 shrink-0 text-primary"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 1 23 12 12 23 1 12Z" />
                  <path d="M12 7 17 12 12 17 7 12Z" />
                </svg>
                {t}
              </li>
            ))}
            <li className="py-5">
              <Placeholder inline={false}>
                What everyday life here includes: meals, housekeeping, the people you live with. From the owner
              </Placeholder>
            </li>
          </ul>
        </div>

        {/* Asymmetric collage of real rooms */}
        <div className="grid grid-cols-6 gap-3 md:col-span-7">
          <ClipReveal className={cn(frame, "col-span-4 row-span-2 aspect-[4/5]")}>
            <div className="absolute inset-0">
              <Photo image={a} label="living room" sizes="(min-width: 768px) 35vw, 66vw" />
            </div>
          </ClipReveal>
          <ClipReveal className={cn(frame, "col-span-2 aspect-[3/4]")}>
            <div className="absolute inset-0">
              <Photo image={b} label="common area" sizes="(min-width: 768px) 18vw, 33vw" />
            </div>
          </ClipReveal>
          <ClipReveal className={cn(frame, "col-span-2 aspect-[3/4]")}>
            <div className="absolute inset-0">
              <Photo image={c} label="bedroom" sizes="(min-width: 768px) 18vw, 33vw" />
            </div>
          </ClipReveal>
          <ClipReveal className={cn(frame, "col-span-6 aspect-[16/7]")}>
            <div className="absolute inset-0">
              <Photo image={d} label="kitchen" sizes="(min-width: 768px) 55vw, 100vw" />
            </div>
          </ClipReveal>
        </div>
      </div>

      {/* Who it's for */}
      <div>
        <h3 className="mb-8 text-[clamp(1.6rem,3vw,2.4rem)]">Who it&apos;s for</h3>
        <Reveal className="grid gap-px overflow-hidden rounded-sm border border-border bg-border md:grid-cols-3">
          {audiences.map(({ Icon, title, text }) => (
            <div key={title} data-reveal="" className="flex flex-col gap-5 bg-background p-7 md:p-9">
              <Icon className="size-8 text-primary" strokeWidth={1.5} aria-hidden />
              <h4 className="type-display text-xl">{title}</h4>
              <p className="text-lg text-muted-foreground">{text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </div>
  )
}
