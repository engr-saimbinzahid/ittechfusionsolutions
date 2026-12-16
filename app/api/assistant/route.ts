import { askGroq } from "@/features/assistant/groq";
import { getAssistantPrompt } from "@/features/assistant/prompt";
import { isConversation } from "@/features/assistant/conversation";
import { askGemini } from "@/features/assistant/gemini";
import { takeChatSlot } from "@/features/assistant/rate-limit";
import { readJson } from "@/lib/json-body";

export async function POST(request: Request) {
  let messages: unknown;
  try {
    messages = await readJson(request, 65_536);
  } catch {
    return Response.json({ error: "Invalid chat request." }, { status: 400 });
  }
  if (!isConversation(messages)) {
    return Response.json({ error: "Check the length of your question and try again." }, { status: 400 });
  }

  const groqKey = process.env.GROQ_API_KEY?.trim();
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  if (!groqKey && !geminiKey) {
    return Response.json({ error: "The assistant is unavailable. Please use the contact page." }, { status: 503 });
  }

  const retryAfter = takeChatSlot(request.headers);
  if (retryAfter) {
    return Response.json(
      { error: "Too many messages. Please wait a minute and try again." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  try {
    const prompt = await getAssistantPrompt();
    if (groqKey) {
      try {
        return Response.json({ answer: await askGroq(groqKey, messages, prompt) });
      } catch (error) {
        if (!geminiKey) throw error;
      }
    }
    if (geminiKey) {
      return Response.json({ answer: await askGemini(geminiKey, messages, prompt) });
    }
  } catch {
    // Provider errors can include account information. Keep them server-side.
  }
  return Response.json(
    { error: "The assistant is unavailable. Please try again later or use the contact page." },
    { status: 503 },
  );
}
