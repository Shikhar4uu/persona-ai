import { Router } from "express";
import { PERSONAS, PersonaId } from "../personas";
import { buildContext } from "../context";
import { streamChat, ChatMessage } from "../llm";

export const chatRouter = Router();

chatRouter.post("/chat", async (req, res) => {
  const { persona, messages } = req.body as { persona: PersonaId; messages: ChatMessage[] };
  const config = PERSONAS[persona];
  if (!config) return res.status(400).json({ error: "Unknown persona" });

  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  const ctx = buildContext(config.system, messages);
  try {
    for await (const token of streamChat(ctx)) {
      res.write(`data: ${JSON.stringify({ token })}\n\n`);
    }
    res.write("data: [DONE]\n\n");
  } catch (e) {
    console.error(e);
    res.write(`data: ${JSON.stringify({ error: "LLM error" })}\n\n`);
  }
  res.end();
});