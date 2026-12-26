import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { beforeEach, expect, test, vi } from "vitest"
import { sendMessage } from "@/lib/send-message"
import { ContactForm } from "./contact-form"

vi.mock("@/lib/send-message", () => ({ sendMessage: vi.fn() }))
const send = vi.mocked(sendMessage)

beforeEach(() => {
  send.mockReset().mockResolvedValue()
  vi.spyOn(console, "error").mockImplementation(() => {})
})

const field = (name: string) => screen.getByRole("textbox", { name })
const submit = () => userEvent.click(screen.getByRole("button", { name: "Send message" }))

async function fill() {
  await userEvent.type(field("Name"), "Ada")
  await userEvent.type(field("Email"), "ada@example.com")
  await userEvent.type(field("Message"), "Hello")
}

test("empty or spaces-only fields show errors, focus the first and send nothing", async () => {
  render(<ContactForm endpoint="https://form.test" />)
  await userEvent.type(field("Name"), "   ")
  await submit()
  expect(field("Name")).toHaveFocus()
  expect(field("Name")).toHaveAccessibleDescription("Enter your name.")
  expect(field("Email")).toHaveAccessibleDescription("Enter an email address like name@example.com.")
  expect(field("Message")).toHaveAccessibleDescription("Write a short message.")
  expect(send).not.toHaveBeenCalled()
})

test("a malformed email is rejected, and its error clears once corrected", async () => {
  render(<ContactForm endpoint="https://form.test" />)
  await fill()
  await userEvent.clear(field("Email"))
  await userEvent.type(field("Email"), "ada")
  await submit()
  expect(field("Email")).toHaveFocus()
  expect(field("Email")).toBeInvalid()
  expect(send).not.toHaveBeenCalled()
  await userEvent.type(field("Email"), "@example.com")
  expect(field("Email")).toBeValid()
})

test("sends the chosen reason and clears the fields", async () => {
  render(<ContactForm endpoint="https://form.test" />)
  await fill()
  await userEvent.click(screen.getByRole("radio", { name: "Contact us" }))
  await submit()
  expect(send).toHaveBeenCalledWith("https://form.test", {
    reason: "Contact us", name: "Ada", email: "ada@example.com", message: "Hello", _honey: "",
  })
  expect(await screen.findByText("Message sent. We’ll reply by email.")).toBeVisible()
  expect(field("Name")).toHaveValue("")
  expect(field("Message")).toHaveValue("")
})

test("a failed send keeps what was typed", async () => {
  send.mockRejectedValue(new Error("nope"))
  render(<ContactForm endpoint="https://form.test" />)
  await fill()
  await submit()
  expect(await screen.findByText("Your message wasn’t sent. Please try again in a few minutes.")).toBeVisible()
  expect(field("Message")).toHaveValue("Hello")
  expect(screen.getByRole("button", { name: "Send message" })).toBeEnabled()
})

test("pressing send again while sending does nothing", async () => {
  send.mockReturnValue(new Promise(() => {}))
  render(<ContactForm endpoint="https://form.test" />)
  await fill()
  await submit()
  const button = screen.getByRole("button", { name: "Sending…" })
  expect(button).toBeDisabled()
  await userEvent.click(button)
  await userEvent.type(field("Name"), "{Enter}")
  expect(send).toHaveBeenCalledTimes(1)
})

test("says the message was not sent when no endpoint is set", async () => {
  render(<ContactForm />)
  await fill()
  await submit()
  expect(await screen.findByText("Your message wasn’t sent: this form isn’t connected yet.")).toBeVisible()
  expect(send).not.toHaveBeenCalled()
})
