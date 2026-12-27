import * as React from "react"
import { cn } from "cn"
import { Slider as SliderPrimitive } from "radix-ui"

// shadcn/ui slider with one thumb. The label and value text go on the thumb, which is what screen readers announce.
function Slider({
  className,
  "aria-label": label,
  "aria-valuetext": valueText,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>) {
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      className={cn("relative flex h-11 w-full touch-pan-y items-center select-none", className)}
      {...props}
    >
      <SliderPrimitive.Track data-slot="slider-track" className="relative h-3 w-full grow overflow-hidden rounded-full bg-white/25">
        <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full bg-coral" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        data-slot="slider-thumb"
        aria-label={label}
        aria-valuetext={valueText}
        className="block size-9 cursor-grab rounded-full border-8 border-coral bg-white transition-transform hover:scale-110 active:scale-95 active:cursor-grabbing"
      />
    </SliderPrimitive.Root>
  )
}

export { Slider }
