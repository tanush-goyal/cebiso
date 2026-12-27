import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { TwoSides } from "./two-sides"

test("action items can be ticked and unticked, and are counted", async () => {
  render(<TwoSides />)
  expect(screen.getByRole("heading", { name: "Suggested action items, example" })).toBeInTheDocument()
  const item = screen.getByRole("checkbox", { name: "Lead the next client handover" })
  await userEvent.click(item)
  expect(item).toBeChecked()
  expect(screen.getByRole("heading", { name: "1 of 3 example items done" })).toBeInTheDocument()
  await userEvent.click(item)
  expect(item).not.toBeChecked()
})
