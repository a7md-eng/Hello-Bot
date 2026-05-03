import TelegramBot from "node-telegram-bot-api";
import { logger } from "./lib/logger";

const token = process.env["TELEGRAM_BOT_TOKEN"];

if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN environment variable is required but was not provided.");
}

const bot = new TelegramBot(token, { polling: true });

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text?.trim().toLowerCase();

  logger.info({ chatId, text }, "Received message");

  if (text === "hello") {
    const firstName = msg.from?.first_name ?? "friend";
    bot.sendMessage(chatId, `welcome ${firstName}`).catch((err) => {
      logger.error({ err }, "Failed to send message");
    });
  }
});

bot.on("polling_error", (err) => {
  logger.error({ err }, "Telegram polling error");
});

logger.info("Telegram bot started and listening for messages");

export default bot;
