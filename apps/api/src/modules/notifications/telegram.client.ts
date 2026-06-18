import { env } from "@/lib/env";

export const sendTelegramMessage = async (message: string) => {
  if (!env.telegramBotToken || !env.telegramChatId) {
    console.info("[telegram:mock]", message);
    return { ok: true as const, mocked: true as const };
  }

  const response = await fetch(`https://api.telegram.org/bot${env.telegramBotToken}/sendMessage`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      chat_id: env.telegramChatId,
      text: message
    })
  });

  if (!response.ok) {
    throw new Error(`Telegram API responded with ${response.status}`);
  }

  return { ok: true as const, mocked: false as const };
};
