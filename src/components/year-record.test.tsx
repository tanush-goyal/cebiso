import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { YearRecord } from "./year-record"

test("moving through the year fills in the review, and moving back empties it", async () => {
  render(<YearRecord />)
  const slider = screen.getByRole("slider", { name: "Month" })
  expect(slider).toHaveAttribute("aria-valuetext", "January")
  expect(screen.getByText("1 of 12 months recorded")).toBeInTheDocument()
  expect(screen.queryByText("Trained two new starters")).not.toBeInTheDocument()

  slider.focus()
  await userEvent.keyboard("{End}")
  expect(slider).toHaveAttribute("aria-valuetext", "December")
  expect(screen.getByText("Trained two new starters")).toBeInTheDocument()
  expect(screen.getByText("The whole year is here. Ready to review.")).toBeInTheDocument()

  await userEvent.keyboard("{ArrowLeft}")
  expect(screen.getByText("11 of 12 months recorded")).toBeInTheDocument()
  expect(screen.queryByText("Closed the audit on time")).not.toBeInTheDocument()
})

test("says the record is an example", () => {
  render(<YearRecord />)
  expect(screen.getByText("Example")).toBeInTheDocument()
})
