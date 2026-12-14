import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/app/db/drizzle";
import { users } from "@/app/db/schema";
import { getSessionUserId } from "./session";

export const getUser = cache(async () => {
  const id = await getSessionUserId();
  if (!id) return null;
  const [user] = await db
    .select({ id: users.id, email: users.email })
    .from(users)
    .where(eq(users.id, id))
    .limit(1);
  return user ?? null;
});

export async function requireUser() {
  const user = await getUser();
  if (!user) redirect("/auth/login");
  return user;
}