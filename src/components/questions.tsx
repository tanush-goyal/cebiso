import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

const QUESTIONS = [
  { q: "What does Cebiso do?", a: "Cebiso is performance management software. It captures what each employee contributes through the year, brings it together for the review, and suggests action items to work on." },
  { q: "How does it save managers time?", a: "Managers don’t have to gather information or consolidate it themselves. The software does both, so the record is there when the review starts." },
  { q: "How does it make reviews fairer?", a: "Each review starts from a complete and correct record of the person’s contributions. Work from early in the year is there next to work from last week." },
  { q: "Can I use it today?", a: "Not yet. We’re in stealth mode while we build, and we’ll launch soon. Send us a message if you’d like to hear from us." },
  { q: "Can I join the team?", a: "Yes, we’d like to hear from you. Choose “Join the team” in the form below and tell us what you do." },
]

export function Questions() {
  return (
    <Accordion type="single" collapsible defaultValue={QUESTIONS[0].q} className="space-y-2">
      {QUESTIONS.map(({ q, a }) => (
        <AccordionItem key={q} value={q} className="border-0 bg-card px-5 transition-colors data-[state=open]:bg-secondary sm:px-7">
          <AccordionTrigger className="cursor-pointer items-center py-5 text-xl font-semibold hover:no-underline [&>svg]:size-6 [&>svg]:text-foreground">{q}</AccordionTrigger>
          <AccordionContent className="max-w-xl pb-7 text-lg leading-relaxed">{a}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  )
}
