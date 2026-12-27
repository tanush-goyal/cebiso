import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"

/** The logo's "C". Its teal and coral halves slide together as it scrolls into view. */
export function JoiningMark({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 65%"] })
  const teal = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : -10, 0])
  const coral = useTransform(scrollYProgress, [0, 1], [reduced ? 0 : 10, 0])
  return (
    <div ref={ref} className={className}>
    <svg viewBox="-1 0 63 64" aria-hidden="true" className="w-full overflow-visible">
      <motion.g style={{ y: coral }}>
        <path fill="#d15227" d="M30 17C7 26 19 63 40 62A31 31 0 0 0 60 49L49 41A16 16 0 0 1 30 17" />
        <path fill="#f69557" d="M6 48Q3 22 30 17C7 26 19 63 40 62Q17 66 6 48" />
      </motion.g>
      <motion.path style={{ y: teal }} fill="#015347" d="M6 48A31 31 0 0 1 60 14L50 24Q42 14 30 17Q3 22 6 48" />
    </svg>
    </div>
  )
}
