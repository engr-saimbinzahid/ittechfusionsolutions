import { limitAnswer, type ChatMessage } from "./conversation";

interface GroqResponse {
  choices?: { message?: { content?: string | null } }[];
}

export async function askGroq(key: string, messages: ChatMessage[], prompt: string) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
      max_completion_tokens: 700,
      messages: [
        { role: "system", content: prompt },
        ...messages.map(({ role, text }) => ({ role, content: text })),
      ],
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(12_000),
  });

  if (!response.ok) throw new Error("Groq request failed");
  const result: GroqResponse = await response.json();
  const content = result.choices?.[0]?.message?.content;
  if (!content?.trim()) throw new Error("Groq returned no answer");
  return limitAnswer(content);
}
