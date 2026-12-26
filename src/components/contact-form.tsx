import { cn } from "cn"
import { type SubmitEvent, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Textarea } from "@/components/ui/textarea"
import { sendMessage } from "@/lib/send-message"

const REASONS = ["Join the team", "Contact us"]
const FIELDS = [
  { name: "name", label: "Name", type: "text", error: "Enter your name." },
  { name: "email", label: "Email", type: "email", error: "Enter an email address like name@example.com." },
  { name: "message", label: "Message", type: "textarea", error: "Write a short message." },
] as const

type FieldName = (typeof FIELDS)[number]["name"]
type Control = HTMLInputElement | HTMLTextAreaElement
type Status = { text: string; failed: boolean }

const isValid = (control: Control) => control.validity.valid && control.value.trim() !== ""

export function ContactForm({ endpoint }: { endpoint?: string }) {
  const [reason, setReason] = useState(REASONS[0])
  const [invalid, setInvalid] = useState<FieldName[]>([])
  const [sending, setSending] = useState(false)
  const [status, setStatus] = useState<Status | null>(null)

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (sending) return
    setStatus(null)

    const form = event.currentTarget
    const control = (name: string) => form.elements.namedItem(name) as Control
    const value = (name: string) => control(name).value.trim()
    const bad = FIELDS.map(({ name }) => name).filter((name) => !isValid(control(name)))
    setInvalid(bad)
    if (bad.length > 0) return control(bad[0]).focus()

    if (!endpoint) return setStatus({ text: "Your message wasn’t sent: this form isn’t connected yet.", failed: true })

    setSending(true)
    try {
      await sendMessage(endpoint, {
        reason, name: value("name"), email: value("email"), message: value("message"), _honey: value("_honey"),
      })
      form.reset()
      setReason(REASONS[0])
      setStatus({ text: "Message sent. We’ll reply by email.", failed: false })
    } catch (error) {
      console.error(error)
      setStatus({ text: "Your message wasn’t sent. Please try again in a few minutes.", failed: true })
    } finally {
      setSending(false)
    }
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <RadioGroup value={reason} onValueChange={setReason} aria-label="Reason" className="flex flex-wrap gap-x-6 gap-y-3">
        {REASONS.map((option) => (
          <Label key={option} className="text-base">
            <RadioGroupItem value={option} />
            {option}
          </Label>
        ))}
      </RadioGroup>

      {FIELDS.map(({ name, label, type, error }) => {
        const bad = invalid.includes(name)
        const props = {
          id: name,
          name,
          required: true,
          "aria-invalid": bad,
          "aria-describedby": bad ? `${name}-error` : undefined,
          onChange: (event: { target: Control }) => {
            if (bad && isValid(event.target)) setInvalid(invalid.filter((other) => other !== name))
          },
        }
        return (
          <div key={name} className="space-y-2">
            <Label htmlFor={name} className="text-base">{label}</Label>
            {type === "textarea" ? (
              <Textarea {...props} rows={5} className="min-h-32 text-base md:text-base" />
            ) : (
              <Input {...props} type={type} autoComplete={name} className="h-11 text-base md:text-base" />
            )}
            {bad && <p id={`${name}-error`} className="text-sm text-destructive">{error}</p>}
          </div>
        )
      })}

      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div>
        <Button type="submit" size="lg" disabled={sending} className="h-12 w-full text-base">
          {sending ? "Sending…" : "Send message"}
        </Button>
        <p role="status" className={cn("not-empty:mt-4", status?.failed ? "text-destructive" : "font-medium text-primary")}>{status?.text}</p>
      </div>
    </form>
  )
}
