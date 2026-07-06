import type { PersonaId } from "./personas";

export type Msg = { role: "user" | "assistant"; content: string };

// In dev this is localhost; in production Vercel injects your backend URL.
const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

export async function streamReply(
  persona: PersonaId,
  messages: Msg[],
  onToken: (t: string) => void
) {
  // 1. Send the conversation to the backend
  const res = await fetch(`${API}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ persona, messages }),
  });
  if (!res.body) throw new Error("No response body");

  // 2. Read the streamed response chunk by chunk
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    // Turn the raw bytes into text and add to our buffer
    buffer += decoder.decode(value, { stream: true });

    // SSE messages are separated by a blank line (\n\n)
    const lines = buffer.split("\n\n");
    buffer = lines.pop() || ""; // keep the last (maybe incomplete) piece

    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      const data = line.slice(6); // remove "data: "
      if (data === "[DONE]") return; // backend says it's finished
      try {
        const parsed = JSON.parse(data);       // { token: "..." }
        if (parsed.token) onToken(parsed.token); // hand each token to the UI
      } catch {
        // ignore partial/broken JSON pieces
      }
    }
  }
}