export type Message = {
  reason: string
  name: string
  email: string
  message: string
  /** Hidden from people. FormSubmit discards messages where a bot filled it in. */
  _honey: string
}

/** Sends a message through FormSubmit. Rejects unless FormSubmit confirms it was accepted. */
export async function sendMessage(endpoint: string, message: Message): Promise<void> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ ...message, _subject: `Cebiso website: ${message.reason}` }),
    signal: AbortSignal.timeout(15_000),
  })
  if (!response.ok) throw new Error(`Form service returned ${response.status}`)

  // FormSubmit answers 200 even when it refuses a message, e.g. before the inbox is activated
  const result = await response.json()
  if (String(result.success) !== "true") throw new Error(result.message ?? "Form service refused the message")
}
