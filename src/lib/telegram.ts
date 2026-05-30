import { env, isTelegramConfigured } from "./env";

/**
 * Send a notification to the guide's Telegram chat. No-op (with a dev log) when the bot
 * token / chat id aren't configured, so submissions never fail because of Telegram.
 */
export async function sendTelegram(text: string): Promise<void> {
  if (!isTelegramConfigured) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[telegram] not configured — would have sent:\n" + text);
    }
    return;
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${env.telegram.botToken}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.telegram.chatId,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );
    if (!res.ok) {
      console.error("[telegram] send failed:", res.status, await res.text());
    }
  } catch (err) {
    console.error("[telegram] send error:", err);
  }
}
