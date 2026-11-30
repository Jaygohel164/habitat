"use client"

import { useId, useState } from "react"
import { CheckCircle2Icon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel, FieldSet, FieldLegend } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

type Errors = Partial<Record<"name" | "phone" | "moveIn", string>>

/**
 * Enquiry / visit request form.
 * Phase 1: validates on the client and shows a confirmation; nothing is sent.
 * Phase 5 replaces `submit` with a server action (zod validation, email via
 * Resend, stored in the CMS enquiries inbox, BotID spam check).
 */
type Option = { id: string; label: string }

export function EnquiryForm({
  roomTypes,
  locations = [],
  defaultLocation,
  propertyName,
}: {
  roomTypes: Option[]
  /** Name of the PG this form is about (inside a PG's showcase); sent with the enquiry */
  propertyName?: string
  /** Shown as a picker only when there is more than one location */
  locations?: Option[]
  defaultLocation?: string
}) {
  const uid = useId()
  const fid = (k: string) => `${uid}-${k}`
  const [errors, setErrors] = useState<Errors>({})
  const [sharing, setSharing] = useState<string[]>([])
  const [location, setLocation] = useState<string[]>(defaultLocation ? [defaultLocation] : [])
  const [sent, setSent] = useState(false)

  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const next: Errors = {}
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").replace(/[\s-]/g, "")
    const moveIn = String(data.get("moveIn") ?? "")
    if (name.length < 2) next.name = "Please enter your name."
    if (!/^(\+?91)?[6-9]\d{9}$/.test(phone)) next.phone = "Enter a 10-digit Indian mobile number."
    if (!moveIn) next.moveIn = "Choose roughly when you'd like to move in."
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
    else {
      const firstId = { name: fid("name"), phone: fid("phone"), moveIn: fid("movein") }[Object.keys(next)[0] as keyof Errors]
      document.getElementById(firstId)?.focus()
    }
  }

  if (sent) {
    return (
      <div role="status" className="flex flex-col items-start gap-4 rounded-sm border border-border bg-card p-8">
        <CheckCircle2Icon className="size-8 text-primary" aria-hidden />
        <p className="font-heading text-3xl">Thanks, we&apos;ve got your request.</p>
        <p className="text-muted-foreground">
          Preview build: enquiries are not delivered yet. In the live site the owner is notified instantly and you&apos;ll get a
          confirmation.
        </p>
        <Button variant="outline" onClick={() => setSent(false)}>
          Send another
        </Button>
      </div>
    )
  }

  return (
    <form noValidate onSubmit={submit} className="rounded-sm border border-border bg-card p-6 md:p-8">
      <FieldGroup className="gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Field data-invalid={!!errors.name || undefined}>
            <FieldLabel htmlFor={fid("name")}>Your name</FieldLabel>
            <Input id={fid("name")} name="name" autoComplete="name" className="h-11" aria-invalid={!!errors.name} />
            <FieldError>{errors.name}</FieldError>
          </Field>
          <Field data-invalid={!!errors.phone || undefined}>
            <FieldLabel htmlFor={fid("phone")}>Mobile number</FieldLabel>
            <Input
              id={fid("phone")}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className="h-11"
              aria-invalid={!!errors.phone}
              aria-describedby={fid("phone-help")}
            />
            <FieldDescription id={fid("phone-help")}>We&apos;ll call or WhatsApp you on this number.</FieldDescription>
            <FieldError>{errors.phone}</FieldError>
          </Field>
        </div>

        {locations.length > 1 && (
          <FieldSet>
            <FieldLegend variant="label">Which location? (optional)</FieldLegend>
            <ToggleGroup
              value={location}
              onValueChange={(v) => setLocation(v as string[])}
              variant="outline"
              spacing={2}
              className="flex-wrap"
            >
              {locations.map((l) => (
                <ToggleGroupItem key={l.id} value={l.id} className="h-11 px-4">
                  {l.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </FieldSet>
        )}
        <input type="hidden" name="location" value={location.join(",")} />
        {propertyName && <input type="hidden" name="property" value={propertyName} />}

        {roomTypes.length > 0 && (
          <FieldSet>
            <FieldLegend variant="label">Room preference (optional)</FieldLegend>
            <ToggleGroup
              multiple
              value={sharing}
              onValueChange={(v) => setSharing(v as string[])}
              variant="outline"
              spacing={2}
              className="flex-wrap"
            >
              {roomTypes.map((s) => (
                <ToggleGroupItem key={s.id} value={s.id} className="h-11 px-4">
                  {s.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <input type="hidden" name="sharing" value={sharing.join(",")} />
          </FieldSet>
        )}

        <Field data-invalid={!!errors.moveIn || undefined} className="sm:max-w-xs">
          <FieldLabel htmlFor={fid("movein")}>Move-in month</FieldLabel>
          <Input id={fid("movein")} name="moveIn" type="month" className="h-11" aria-invalid={!!errors.moveIn} />
          <FieldError>{errors.moveIn}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor={fid("msg")}>Anything we should know? (optional)</FieldLabel>
          <Textarea id={fid("msg")} name="message" rows={3} placeholder="e.g. preferred visit time, food preference" />
        </Field>

        <Button type="submit" size="lg" className="w-full sm:w-auto">
          Request a visit
        </Button>
      </FieldGroup>
    </form>
  )
}
