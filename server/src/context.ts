import type { ChatMessage } from "./llm";

const MAX_TURNS = 12;

export function buildContext(system: string, history: ChatMessage[]): ChatMessage[] {
  const recent = history.slice(-MAX_TURNS);
  const older = history.slice(0, -MAX_TURNS);

  const messages: ChatMessage[] = [{ role: "system", content: system }];

  if (older.length > 0) {
    const summary = older.map((m) => `${m.role}: ${m.content}`).join("\n").slice(0, 1500);
    messages.push({ role: "system", content: `Conversation so far (summary):\n${summary}` });
  }
  return [...messages, ...recent];
}