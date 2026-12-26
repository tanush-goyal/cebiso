import { render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"
import { App } from "./App"

test("has one main headline, and says who and when", () => {
  render(<App />)
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("One record that both sides can trust")
  expect(screen.getAllByRole("img", { name: "Cebiso" })[0]).toBeVisible()
  expect(screen.getByText(/built by a team of industry experts and brilliant minds/)).toBeVisible()
  expect(screen.getByText(/stealth mode/)).toBeVisible()
})

test("every in-page link has a destination", () => {
  const { container } = render(<App />)
  expect(screen.getByRole("link", { name: "About us" })).toHaveAttribute("href", "#about")
  expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "#contact")
  for (const link of container.querySelectorAll("a[href^='#']"))
    expect(container.querySelector(link.getAttribute("href")!)).toBeInTheDocument()
})

test("opening a link straight to a section scrolls to it", () => {
  const scroll = vi.fn()
  Element.prototype.scrollIntoView = scroll
  location.hash = "#contact"
  const { container } = render(<App />)
  expect(scroll.mock.contexts).toEqual([container.querySelector("#contact")])
  location.hash = ""
})

test("the form uses the FormSubmit code, so no email address is published", () => {
  expect(import.meta.env.VITE_FORM_ENDPOINT).toMatch(/^https:\/\/formsubmit\.co\/ajax\/[0-9a-f]{32}$/)
})
