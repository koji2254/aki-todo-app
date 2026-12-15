"use server";

import { and, eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/app/db/drizzle";
import { items, lists } from "@/app/db/schema";
import { requireUser } from "@/app/lib/dal";

export type Result = { error?: string };

const textSchema = z.string().trim().min(1, "Item text is required").max(200, "Too long (max 200)");
const idSchema = z.string().uuid();

// Items the user is allowed to touch = items inside lists they own
function ownedItem(itemId: string, userId: string) {
  return and(
    eq(items.id, itemId),
    inArray(items.listId, db.select({ id: lists.id }).from(lists).where(eq(lists.userId, userId)))
  );
}

const dueSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date")
  .or(z.literal(""))
  .transform((v) => v || null);

export async function addItem(listId: string, value: string, due: string): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(listId).success) return { error: "Invalid list" };
  const p = textSchema.safeParse(value);
  if (!p.success) return { error: p.error.issues[0].message };
  const d = dueSchema.safeParse(due);
  if (!d.success) return { error: "Invalid date" };

  const [list] = await db
    .select({ id: lists.id })
    .from(lists)
    .where(and(eq(lists.id, listId), eq(lists.userId, user.id)))
    .limit(1);
  if (!list) return { error: "List not found" };

  await db.insert(items).values({ listId, text: p.data, dueDate: d.data });
  revalidatePath("/app/lists", "layout");
  return {};
}

export async function editItem(itemId: string, value: string, due: string): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(itemId).success) return { error: "Invalid item" };
  const p = textSchema.safeParse(value);
  if (!p.success) return { error: p.error.issues[0].message };
  const d = dueSchema.safeParse(due);
  if (!d.success) return { error: "Invalid date" };

  await db.update(items).set({ text: p.data, dueDate: d.data }).where(ownedItem(itemId, user.id));
  revalidatePath("/app/lists", "layout");
  return {};
}

export async function toggleItem(itemId: string, done: boolean): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(itemId).success) return { error: "Invalid item" };
  await db.update(items).set({ done }).where(ownedItem(itemId, user.id));
  revalidatePath("/lists", "layout");
  return {};
}

export async function deleteItem(itemId: string): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(itemId).success) return { error: "Invalid item" };
  await db.delete(items).where(ownedItem(itemId, user.id));
  revalidatePath("/lists", "layout");
  return {};
}

export async function clearCompleted(listId: string): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(listId).success) return { error: "Invalid list" };

  const [list] = await db
    .select({ id: lists.id })
    .from(lists)
    .where(and(eq(lists.id, listId), eq(lists.userId, user.id)))
    .limit(1);
  if (!list) return { error: "List not found" };

  await db.delete(items).where(and(eq(items.listId, listId), eq(items.done, true)));
  revalidatePath("/lists", "layout");
  return {};
}