import { pgTable, text, integer, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

export const telegramUsersTable = pgTable(
  "telegram_users",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    telegramUserId: integer("telegram_user_id").notNull(),
    username: text("username"),
    firstName: text("first_name").notNull(),
    messageCount: integer("message_count").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    telegramUserIdIdx: uniqueIndex("telegram_users_telegram_user_id_idx").on(table.telegramUserId),
  }),
);

export type TelegramUser = typeof telegramUsersTable.$inferSelect;