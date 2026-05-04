import TelegramBot from "node-telegram-bot-api";
import { db, telegramUsersTable } from "@workspace/db";
import { sql } from "drizzle-orm";
import { logger } from "./lib/logger";

const token = process.env["TELEGRAM_BOT_TOKEN"];

if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN environment variable is required but was not provided.");
}

const bot = new TelegramBot(token, { polling: true });

const ready = db.execute(sql`
  CREATE TABLE IF NOT EXISTS telegram_users (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    telegram_user_id integer NOT NULL UNIQUE,
    username text,
    first_name text NOT NULL,
    message_count integer NOT NULL DEFAULT 0,
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()
  )
`);

void ready.catch((err) => {
  logger.error({ err }, "Failed to ensure telegram_users table exists");
});

bot.onText(/^\/admin(?:\s+(.+))?$/, async (msg, match) => {
  const chatId = msg.chat.id;
  const providedKey = match?.[1]?.trim();
  const adminSecret = process.env["ADMIN_SECRET"];

  if (!adminSecret || providedKey !== adminSecret) {
    await bot.sendMessage(chatId, "forbidden");
    return;
  }

  const users = await db
    .select({
      username: telegramUsersTable.username,
      firstName: telegramUsersTable.firstName,
      messageCount: telegramUsersTable.messageCount,
    })
    .from(telegramUsersTable)
    .orderBy(sql`${telegramUsersTable.messageCount} desc`);

  const lines = users.map((user) => {
    const displayName = user.username ? `@${user.username}` : user.firstName;
    return `${displayName}: ${user.messageCount}`;
  });

  await bot.sendMessage(chatId, lines.length > 0 ? lines.join("\n") : "no users yet");
});

bot.on("message", (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text?.trim().toLowerCase();
  const telegramUserId = msg.from?.id;
  const firstName = msg.from?.first_name ?? "friend";
  const username = msg.from?.username ?? null;

  logger.info({ chatId, text }, "Received message");

  if (telegramUserId) {
    void ready
      .then(() =>
        db
          .insert(telegramUsersTable)
          .values({
            telegramUserId,
            username,
            firstName,
            messageCount: 1,
          })
          .onConflictDoUpdate({
            target: telegramUsersTable.telegramUserId,
            set: {
              username,
              firstName,
              messageCount: sql`${telegramUsersTable.messageCount} + 1`,
              updatedAt: sql`NOW()`,
            },
          }),
      )
      .catch((err) => {
        logger.error({ err }, "Failed to record telegram user");
      });
  }

  if (text === "hello") {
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
