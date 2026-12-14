import "server-only";
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/app/db/drizzle";
import { items, lists } from "@/app/db/schema";

export async function getLists(userId: string) {
  return db
    .select({
      id: lists.id,
      name: lists.name,
      openCount: sql<number>`count(${items.id}) filter (where ${items.done} = false)`.mapWith(Number),
      totalCount: sql<number>`count(${items.id})`.mapWith(Number),
    })
    .from(lists)
    .leftJoin(items, eq(items.listId, lists.id))
    .where(eq(lists.userId, userId))
    .groupBy(lists.id)
    .orderBy(desc(lists.createdAt));
}

// Returns null if the list doesn't exist OR belongs to someone else
export async function getList(userId: string, listId: string) {
  if (!z.string().uuid().safeParse(listId).success) return null;
  const [list] = await db
    .select({ id: lists.id, name: lists.name })
    .from(lists)
    .where(and(eq(lists.id, listId), eq(lists.userId, userId)))
    .limit(1);
  return list ?? null;
}

// Only call this after getList() has confirmed ownership. Open items first, done at the bottom.
export async function getItems(listId: string) {
  return db
    .select({ id: items.id, text: items.text, done: items.done })
    .from(items)
    .where(eq(items.listId, listId))
    .orderBy(asc(items.done), asc(items.createdAt));
}