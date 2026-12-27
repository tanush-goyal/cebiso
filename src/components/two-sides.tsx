import { cn } from "cn"
import { useState } from "react"
import { BlurFade } from "@/components/ui/blur-fade"
import { Checkbox, CheckboxBase } from "@/components/untitled/checkbox"

const HANDLED = ["Gather the year’s contributions", "Consolidate them into one record", "Call out suggested action items"]
const ACTIONS = ["Lead the next client handover", "Practise presenting with a mentor", "Share the support guide with other teams"]

export function TwoSides() {
  const [done, setDone] = useState<string[]>([])
  return (
    <div className="grid lg:grid-cols-2">
      <Side
        className="bg-secondary lg:pl-[max(2rem,calc((100vw-80rem)/2))]"
        audience="For managers"
        title="No more chasing updates"
        text="You don’t have to ask around or piece together old notes. Cebiso collects the year and puts it in one place, so your time goes into the conversation."
        listTitle="Handled by Cebiso"
      >
        <ul className="space-y-4">
          {HANDLED.map((task) => (
            <li key={task} className="flex items-start gap-4 text-lg leading-snug font-medium">
              <CheckboxBase size="md" isSelected className="mt-0.5 cursor-default" />
              {task}
            </li>
          ))}
        </ul>
      </Side>
      <Side
        className="bg-peach lg:pr-[max(2rem,calc((100vw-80rem)/2))]"
        audience="For employees"
        title="Your whole year counts"
        text="Your contributions are captured completely and correctly, so your review reflects the work you did. Suggested action items show you what to improve next."
        listTitle={done.length ? `${done.length} of ${ACTIONS.length} example items done` : "Suggested action items, example"}
      >
        {ACTIONS.map((action) => (
          <Checkbox
            key={action}
            size="md"
            className="cursor-pointer gap-4 [&_p]:text-lg [&_p]:leading-snug"
            label={action}
            isSelected={done.includes(action)}
            onChange={(on) => setDone(on ? [...done, action] : done.filter((other) => other !== action))}
          />
        ))}
      </Side>
    </div>
  )
}

function Side({ className, audience, title, text, listTitle, children }: {
  className: string; audience: string; title: string; text: string; listTitle: string; children: React.ReactNode
}) {
  return (
    <section className={cn("flex flex-col px-5 py-16 sm:px-8 md:py-24 lg:px-16", className)}>
      <BlurFade inView direction="up" offset={24} blur="0px" className="flex-1">
        <h3 className="text-3xl leading-none font-bold tracking-[-0.035em] text-balance md:text-5xl xl:text-6xl">{title}</h3>
        <p className="mt-6 max-w-lg text-lg leading-relaxed"><strong>{audience}.</strong> {text}</p>
      </BlurFade>
      <BlurFade inView direction="up" offset={32} blur="0px" delay={0.12} className="mt-10 bg-card p-6 sm:p-8">
        <h4 className="text-xl font-bold">{listTitle}</h4>
        <div className="mt-5 space-y-4">{children}</div>
      </BlurFade>
    </section>
  )
}
