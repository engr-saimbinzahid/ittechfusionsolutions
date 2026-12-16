import { isIP } from "node:net";

const windowMs = 60_000;
const clientQuota = 6;
const globalQuota = 40;
const clients = new Map<string, number>();
let windowStart = 0;
let total = 0;

export function takeChatSlot(headers: Headers) {
  const now = Date.now();
  if (now >= windowStart + windowMs) {
    windowStart = now;
    clients.clear();
    total = 0;
  }

  // A proxy that appends the connected address puts it at the right edge.
  const forwarded = headers.get("x-forwarded-for")?.split(",").at(-1)?.trim();
  const client = forwarded && isIP(forwarded) ? forwarded : "unknown";
  const used = clients.get(client) ?? 0;
  if (total >= globalQuota || used >= clientQuota) {
    return Math.ceil((windowStart + windowMs - now) / 1000);
  }
  clients.set(client, used + 1);
  total++;
  return 0;
}
