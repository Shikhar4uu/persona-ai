import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.NVIDIA_API_KEY ,
              baseURL: "https://integrate.api.nvidia.com/v1",
});

export type ChatMessage = { role: "system" | "user" | "assistant"; content: string };

export async function* streamChat(messages: ChatMessage[]) {
  const stream = await client.chat.completions.create({
    model: "openai/gpt-oss-120b",
    messages,
    temperature: 0.8,
    stream: true,
  });
  for await (const chunk of stream) {
    const token = chunk.choices[0]?.delta?.content;
    if (token) yield token;
  }
}