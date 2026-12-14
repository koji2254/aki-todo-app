"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { db } from "@/app/db/drizzle";
import { lists } from "@/app/db/schema";
import { requireUser } from "@/app/lib/dal";

export type Result = { error?: string };

const nameSchema = z.string().trim().min(1, "Name is required").max(60, "Name is too long (max 60)");
const idSchema = z.string().uuid();

export async function createList(value: string): Promise<Result> {
  const user = await requireUser();
  const p = nameSchema.safeParse(value);
  if (!p.success) return { error: p.error.issues[0].message };
  await db.insert(lists).values({ userId: user.id, name: p.data });
  revalidatePath("/lists");
  return {};
}

export async function renameList(id: string, value: string): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(id).success) return { error: "Invalid list" };
  const p = nameSchema.safeParse(value);
  if (!p.success) return { error: p.error.issues[0].message };
  await db.update(lists).set({ name: p.data }).where(and(eq(lists.id, id), eq(lists.userId, user.id)));
  revalidatePath("/lists", "layout");
  return {};
}

export async function deleteList(id: string): Promise<Result> {
  const user = await requireUser();
  if (!idSchema.safeParse(id).success) return { error: "Invalid list" };
  await db.delete(lists).where(and(eq(lists.id, id), eq(lists.userId, user.id)));
  revalidatePath("/lists", "layout");
  return {};
}