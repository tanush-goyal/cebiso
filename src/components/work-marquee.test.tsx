import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { WorkMarquee } from "./work-marquee"

test("the moving examples can be paused, and are read out once", async () => {
  render(<WorkMarquee />)
  await userEvent.click(screen.getByRole("button", { name: "Pause" }))
  expect(screen.getByRole("button", { name: "Play" })).toBeInTheDocument()
  expect(screen.getAllByText("March").filter((el) => !el.closest("[aria-hidden]"))).toHaveLength(1)
})
