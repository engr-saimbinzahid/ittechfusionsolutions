export const maxTurns = 9;
export const maxQuestionLength = 1200;
const maxAnswerLength = 2500;

export type ChatMessage = { role: "user" | "assistant"; text: string };

function isMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object" || !("role" in value) || !("text" in value)) return false;
  const { role, text } = value;
  return (role === "user" || role === "assistant") &&
    typeof text === "string" && text.trim().length > 0 &&
    text.length <= (role === "user" ? maxQuestionLength : maxAnswerLength);
}

export function isConversation(value: unknown): value is ChatMessage[] {
  return Array.isArray(value) && value.length > 0 && value.length <= maxTurns &&
    value.length % 2 === 1 &&
    value.every((message, index) => isMessage(message) &&
      message.role === (index % 2 === 0 ? "user" : "assistant"));
}

export function limitAnswer(text: string) {
  return text
    .trim()
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/(^|\n)#{1,6}\s+/g, "$1")
    .slice(0, maxAnswerLength);
}
