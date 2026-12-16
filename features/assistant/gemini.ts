import { limitAnswer, type ChatMessage } from "./conversation";

interface GeminiResponse {
  candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[];
}

export async function askGemini(key: string, messages: ChatMessage[], prompt: string) {
  const model = process.env.GEMINI_MODEL || "gemini-3.8-flash";
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: prompt }],
        },
        contents: messages.map(({ role, text }) => ({
          role: role === "user" ? "user" : "model",
          parts: [{ text }],
        })),
        generationConfig: { maxOutputTokens: 700 },
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(20_000),
    },
  );

  if (!response.ok) throw new Error("Gemini request failed");
  const result: GeminiResponse = await response.json();
  const text = result.candidates?.[0]?.content?.parts
    ?.filter((part) => !part.thought && typeof part.text === "string")
    .map((part) => part.text).join("\n");
  if (!text?.trim()) throw new Error("Gemini returned no answer");
  return limitAnswer(text);
}
