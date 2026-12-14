"use server";

import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/app/db/drizzle";
import { users } from "@/app/db/schema";
import { createSession, deleteSession } from "@/app/lib/session";
import { loginSchema, signupSchema } from "@/app/lib/validation";

export type AuthState =
  | { email?: string; errors?: { email?: string; password?: string }; message?: string }
  | undefined;

function read(formData: FormData) {
  return {
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
  };
}

export async function signup(_: AuthState, formData: FormData): Promise<AuthState> {
  const raw = read(formData);
  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) {
    const f = parsed.error.flatten().fieldErrors;
    return { email: raw.email, errors: { email: f.email?.[0], password: f.password?.[0] } };
  }
  const { email, password } = parsed.data;

  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.email, email)).limit(1);
  if (existing) return { email, errors: { email: "An account with this email already exists" } };

  let userId: string;
  try {
    const passwordHash = await bcrypt.hash(password, 12);
    const [created] = await db.insert(users).values({ email, passwordHash }).returning({ id: users.id });
    userId = created.id;
  } catch {
    return { email, message: "Could not create account. Please try again." };
  }

  await createSession(userId);
  redirect("/app/lists");
}

export async function login(_: AuthState, formData: FormData): Promise<AuthState> {
  const raw = read(formData);
  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    const f = parsed.error.flatten().fieldErrors;
    return { email: raw.email, errors: { email: f.email?.[0], password: f.password?.[0] } };
  }
  const { email, password } = parsed.data;

  const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
  const ok = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !ok) return { email, message: "Invalid email or password" };

  await createSession(user.id);
  redirect("/app/lists");
}

export async function logout() {
  await deleteSession();
  redirect("/auth/login");
}