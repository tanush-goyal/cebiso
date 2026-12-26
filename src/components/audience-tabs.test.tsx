import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { expect, test } from "vitest"
import { AudienceTabs } from "./audience-tabs"

test("shows managers first, then the employee view with action items", async () => {
  render(<AudienceTabs />)
  expect(screen.getByRole("heading", { name: "The gathering is done for you" })).toBeVisible()
  expect(screen.queryByText("Suggested action items")).not.toBeInTheDocument()

  await userEvent.click(screen.getByRole("tab", { name: "For employees" }))
  expect(screen.getByRole("heading", { name: "Your whole year counts" })).toBeVisible()
  await waitFor(() => expect(screen.getByText("Suggested action items")).toBeVisible())
  expect(screen.queryByRole("heading", { name: "The gathering is done for you" })).not.toBeInTheDocument()
})
