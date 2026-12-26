import { afterEach, expect, test, vi } from "vitest"
import { sendMessage } from "./send-message"

const message = { reason: "Join the team", name: "Ada", email: "ada@example.com", message: "Hello", _honey: "" }
const reply = (body: unknown, status = 200) => vi.fn(async (_url: string, _init: RequestInit) => new Response(JSON.stringify(body), { status }))

afterEach(() => vi.restoreAllMocks())

test("posts the message and resolves when delivery is confirmed", async () => {
  const fetch = reply({ success: "true" })
  vi.stubGlobal("fetch", fetch)
  await sendMessage("https://form.test/x", message)
  const [url, init] = fetch.mock.calls[0]
  expect(url).toBe("https://form.test/x")
  expect(init.method).toBe("POST")
  expect(init.signal).toBeInstanceOf(AbortSignal)
  expect(JSON.parse(init.body as string)).toEqual({ ...message, _subject: "Cebiso website: Join the team" })
})

test("rejects a 200 reply that reports failure, such as an inbox awaiting activation", async () => {
  vi.stubGlobal("fetch", reply({ success: "false", message: "This form needs Activation." }))
  await expect(sendMessage("https://form.test/x", message)).rejects.toThrow("This form needs Activation.")
})

test("rejects a server error", async () => {
  vi.stubGlobal("fetch", reply({ success: "true" }, 500))
  await expect(sendMessage("https://form.test/x", message)).rejects.toThrow("500")
})

test("rejects when the network fails", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("offline") }))
  await expect(sendMessage("https://form.test/x", message)).rejects.toThrow("offline")
})
