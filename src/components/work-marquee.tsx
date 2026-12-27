import { cn } from "cn"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Marquee } from "@/components/ui/marquee"
import { YEAR } from "@/lib/example-year"

const ROWS = [YEAR.slice(0, 6), YEAR.slice(6)]

export function WorkMarquee() {
  const [paused, setPaused] = useState(false)
  return (
    <div>
      <div role="group" aria-label="Examples of recorded work" className="space-y-3">
        {ROWS.map((row, index) => (
          <Marquee
            key={index}
            reverse={index === 1}
            repeat={3}
            className={cn(
              "p-0 [--duration:55s] [--gap:.75rem]",
              paused && "[&>div]:[animation-play-state:paused]",
              // Without motion, show each example once and let them wrap
              "motion-reduce:px-5 motion-reduce:[&>div]:shrink motion-reduce:[&>div]:flex-wrap motion-reduce:[&>div]:justify-start motion-reduce:[&>[aria-hidden]]:hidden"
            )}
          >
            {row.map(({ month, work }) => (
              <p key={month} className={cn("px-6 py-5 text-xl md:px-8 md:py-7 md:text-3xl", index === 0 ? "bg-secondary" : "bg-peach")}>
                <span className="font-bold">{month}</span> {work}
              </p>
            ))}
          </Marquee>
        ))}
      </div>
      <div className="mt-5 px-5 motion-reduce:hidden sm:px-8">
        <div className="mx-auto max-w-7xl"><Button variant="secondary" className="h-11 px-5 text-base" onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</Button></div>
      </div>
    </div>
  )
}
