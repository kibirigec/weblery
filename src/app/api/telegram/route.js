import { GOALS, briefMessage, validContact } from "@/config/enquiry";
import { MARKETS, resolveMarket } from "@/config/markets";

const failure = status => Response.json({ success: false }, { status });

export async function POST(request) {
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return failure(415);
  if (Number(request.headers.get("content-length")) > 8192) return failure(413);
  const { service, goal, contact, note } = (await request.json().catch(() => null)) ?? {};
  if (typeof service !== "string" || !Object.hasOwn(GOALS, service)
      || (goal !== "" && !GOALS[service].includes(goal))
      || typeof note !== "string" || note.length > 500 || !validContact(contact)) return failure(400);

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return failure(503);
  const market = resolveMarket(request.headers.get("host") || "");
  const text = MARKETS[market].label + " · Project brief\n\n" + briefMessage({ service, goal, note, contact });
  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text, link_preview_options: { is_disabled: true } }),
      signal: AbortSignal.timeout(9000),
    });
    if (!response.ok || !(await response.json()).ok) return failure(502);
    return Response.json({ success: true });
  } catch {
    return failure(502);
  }
}
