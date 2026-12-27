import { render, screen } from "@testing-library/react"
import { expect, test, vi } from "vitest"
import { App } from "./App"

test("has one main headline, and says who and when", () => {
  render(<App />)
  expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1)
  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("you can stand behind")
  expect(screen.getAllByRole("img", { name: "Cebiso" })[0]).toBeVisible()
  expect(screen.getByRole("heading", { name: "Built by industry experts" })).toBeVisible()
  expect(screen.getByText(/Cebiso is performance management software. It records/)).toBeInTheDocument()
  expect(screen.getByText(/We’re in stealth mode while we build, and we’ll launch soon. If/)).toBeInTheDocument()
})

test("every in-page link has a destination", () => {
  const { container } = render(<App />)
  expect(screen.getByRole("link", { name: "About us" })).toHaveAttribute("href", "#about")
  expect(screen.getAllByRole("link", { name: "Contact us" })[0]).toHaveAttribute("href", "#contact")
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
