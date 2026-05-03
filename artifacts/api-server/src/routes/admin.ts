import { Router, type IRouter } from "express";
import { desc } from "drizzle-orm";
import { db, telegramUsersTable } from "@workspace/db";

const router: IRouter = Router();

router.get("/admin", async (req, res) => {
  const adminSecret = process.env["ADMIN_SECRET"];

  if (!adminSecret || req.query["key"] !== adminSecret) {
    res.status(403).type("text").send("Forbidden");
    return;
  }

  const users = await db
    .select({
      telegramUserId: telegramUsersTable.telegramUserId,
      username: telegramUsersTable.username,
      firstName: telegramUsersTable.firstName,
      messageCount: telegramUsersTable.messageCount,
      updatedAt: telegramUsersTable.updatedAt,
    })
    .from(telegramUsersTable)
    .orderBy(desc(telegramUsersTable.messageCount), desc(telegramUsersTable.updatedAt));

  const rows = users
    .map((user) => {
      const displayName = user.username ? `@${user.username}` : user.firstName;
      return `<tr><td>${displayName}</td><td>${user.messageCount}</td></tr>`;
    })
    .join("");

  res
    .type("html")
    .send(`<!doctype html><html><head><title>Telegram Admin</title></head><body><h1>Telegram Users</h1><table><thead><tr><th>User</th><th>Messages</th></tr></thead><tbody>${rows}</tbody></table></body></html>`);
});

export default router;