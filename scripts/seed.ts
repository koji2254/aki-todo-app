import { loadEnvConfig } from "@next/env";
loadEnvConfig(process.cwd());

async function main() {
  const { db } = await import("../app/db/drizzle");
  const { users, lists, items } = await import("../app/db/schema");
  const { eq } = await import("drizzle-orm");
  const bcrypt = (await import("bcryptjs")).default;

  const email = "judge@aki-warmup.dev";
  const password = "Warmup#2026";

  await db.delete(users).where(eq(users.email, email)); // cascades to lists + items

  const [user] = await db
    .insert(users)
    .values({ email, passwordHash: await bcrypt.hash(password, 12) })
    .returning();

  const data: Record<string, [string, boolean][]> = {
    "Groceries": [["Rice", true], ["Tomatoes", true], ["Cooking oil", false], ["Bread", false]],
    "Work": [["Send weekly report", true], ["Review pull requests", false], ["Plan sprint", false]],
    "Weekend": [["Laundry", false], ["Call family", true]],
  };

  for (const [name, rows] of Object.entries(data)) {
    const [list] = await db.insert(lists).values({ userId: user.id, name }).returning();
    await db.insert(items).values(rows.map(([text, done]) => ({ listId: list.id, text, done })));
  }

  console.log(`Seeded ${email} / ${password}`);
}

main().then(() => process.exit(0)).catch((e) => { console.error(e); process.exit(1); });