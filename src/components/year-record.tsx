import { cn } from "cn"
import { motion, useInView, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { Slider } from "@/components/ui/slider"
import { YEAR } from "@/lib/example-year"

const LAST = YEAR.length - 1

/** Drag through the year and watch the review fill in. Plays through once by itself, unless someone takes over. */
export function YearRecord({ headingClass }: { headingClass?: string }) {
  const reduced = useReducedMotion()
  const [month, setMonth] = useState(reduced ? LAST : 0)
  const [playing, setPlaying] = useState(!reduced)
  const ref = useRef<HTMLDivElement>(null)
  const seen = useInView(ref, { once: true, amount: 0.35 })

  useEffect(() => {
    if (!seen || !playing || month >= LAST) return
    const timer = setTimeout(() => setMonth(month + 1), 380)
    return () => clearTimeout(timer)
  }, [seen, playing, month])

  return (
    <div ref={ref} className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
      <div className="flex flex-col justify-between gap-10">
        <h2 className={headingClass}>See a year become a review</h2>
        <div>
          <motion.div key={month} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
            <p className="text-[clamp(3.25rem,8vw,7.5rem)] leading-none font-bold tracking-[-0.045em] text-coral">{YEAR[month].month}</p>
            <p className="mt-4 text-xl md:text-2xl">{YEAR[month].work}</p>
          </motion.div>
          <Slider
            className="mt-8"
            aria-label="Month"
            aria-valuetext={YEAR[month].month}
            max={LAST}
            value={[month]}
            onPointerDown={() => setPlaying(false)}
            onValueChange={([value]) => {
              setPlaying(false)
              setMonth(value)
            }}
          />
          <p className="mt-2">Drag through the year to see what Cebiso records.</p>
        </div>
      </div>

      <div className="bg-card p-6 text-card-foreground sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="text-2xl font-bold tracking-tight">Maya’s review</h3>
          <p className="text-muted-foreground">Example</p>
        </div>
        <ol className="mt-5 space-y-1">
          {YEAR.map(({ month: name, work }, index) => {
            const recorded = index <= month
            return (
              <li key={name} className={cn("flex min-h-9 items-center gap-4 px-3 transition-colors duration-300", index === month ? "bg-peach" : recorded && "bg-muted")}>
                <span className={cn("w-9 shrink-0", recorded ? "font-semibold" : "text-muted-foreground")}>{name.slice(0, 3)}</span>
                {recorded && (
                  <motion.span initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, ease: "easeOut" }}>{work}</motion.span>
                )}
              </li>
            )
          })}
        </ol>
        <p className={cn("mt-5 px-3 py-3 font-semibold transition-colors duration-300", month === LAST ? "bg-primary text-primary-foreground" : "bg-secondary")}>
          {month === LAST ? "The whole year is here. Ready to review." : `${month + 1} of 12 months recorded`}
        </p>
      </div>
    </div>
  )
}
