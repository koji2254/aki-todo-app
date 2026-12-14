"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, signup } from "@/app/actions/auth";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  const [state, action, pending] = useActionState(isLogin ? login : signup, undefined);

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">{isLogin ? "Welcome back" : "Create your account"}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {isLogin ? "Log in to see your lists." : "Sign up to start your to-do lists."}
        </p>

        <form action={action} className="mt-6 space-y-4" noValidate>
          {state?.message && (
            <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{state.message}</p>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium">Email</label>
            <input
              id="email" name="email" type="email" autoComplete="email"
              defaultValue={state?.email}
              className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black"
            />
            {state?.errors?.email && <p className="mt-1 text-sm text-red-600">{state.errors.email}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium">Password</label>
            <input
              id="password" name="password" type="password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              className="mt-1 w-full rounded-md border px-3 py-2 outline-none focus:ring-2 focus:ring-black"
            />
            {state?.errors?.password && <p className="mt-1 text-sm text-red-600">{state.errors.password}</p>}
          </div>

          <button
            disabled={pending}
            className="w-full rounded-md bg-black py-2 font-medium text-white disabled:opacity-60"
          >
            {pending ? "Please wait…" : isLogin ? "Log in" : "Sign up"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-gray-600">
          {isLogin ? "No account? " : "Already have an account? "}
          <Link href={isLogin ? "/signup" : "/login"} className="font-medium underline">
            {isLogin ? "Sign up" : "Log in"}
          </Link>
        </p>
      </div>
    </main>
  );
}