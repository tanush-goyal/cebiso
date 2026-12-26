import { type ReactNode, type RefObject, useRef } from "react"
import mark from "@/assets/mark.webp"
import { AnimatedBeam } from "@/components/ui/animated-beam"

function Node({ ref, children }: { ref: RefObject<HTMLDivElement | null>; children: ReactNode }) {
  return (
    <div ref={ref} className="relative z-10 rounded-full border bg-card px-3 py-1.5 text-sm font-medium sm:px-5 sm:py-2 sm:text-base">
      {children}
    </div>
  )
}

/** Shows contributions flowing into one record, and that record reaching both sides. */
export function RecordFlow() {
  const container = useRef<HTMLDivElement>(null)
  const cebiso = useRef<HTMLDivElement>(null)
  const march = useRef<HTMLDivElement>(null)
  const june = useRef<HTMLDivElement>(null)
  const september = useRef<HTMLDivElement>(null)
  const manager = useRef<HTMLDivElement>(null)
  const employee = useRef<HTMLDivElement>(null)

  // The light runs left to right twice, then stops
  const beam = {
    containerRef: container,
    pathColor: "var(--primary)",
    pathOpacity: 0.25,
    gradientStartColor: "#2fc872",
    gradientStopColor: "#0e9555",
    duration: 2.4,
    repeat: 1,
  }

  return (
    <div
      ref={container}
      role="img"
      aria-label="Contributions from March, June and September go into Cebiso, which gives the manager and the employee the same record."
      className="relative mx-auto flex h-44 w-full max-w-2xl items-center justify-between sm:h-52"
    >
      <div className="flex h-full flex-col items-start justify-between">
        <Node ref={march}>March</Node>
        <Node ref={june}>June</Node>
        <Node ref={september}>September</Node>
      </div>
      <div ref={cebiso} className="relative z-10 grid size-18 place-items-center rounded-full border bg-card sm:size-24">
        <img src={mark} alt="" width={151} height={160} className="h-10 w-auto sm:h-14" />
      </div>
      <div className="flex h-full flex-col items-end justify-around">
        <Node ref={manager}>Manager</Node>
        <Node ref={employee}>Employee</Node>
      </div>

      <AnimatedBeam {...beam} fromRef={march} toRef={cebiso} curvature={-30} />
      <AnimatedBeam {...beam} fromRef={june} toRef={cebiso} />
      <AnimatedBeam {...beam} fromRef={september} toRef={cebiso} curvature={30} />
      <AnimatedBeam {...beam} fromRef={cebiso} toRef={manager} curvature={20} />
      <AnimatedBeam {...beam} fromRef={cebiso} toRef={employee} curvature={-20} />
    </div>
  )
}
