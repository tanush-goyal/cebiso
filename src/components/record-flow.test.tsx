import { render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import { RecordFlow } from "./record-flow"

test("describes the diagram as one image instead of loose labels", () => {
  render(<RecordFlow />)
  expect(
    screen.getByRole("img", {
      name: "Contributions from March, June and September go into Cebiso, which gives the manager and the employee the same record.",
    }),
  ).toBeVisible()
})
