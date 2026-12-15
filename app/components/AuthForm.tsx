"use client";

import { useActionState, useState, useEffect } from "react";
import Link from "next/link";
import { login, signup } from "@/app/actions/auth";

function Check({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
      strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

const input =
  "mt-1.5 w-full rounded-xl border bg-white px-4 py-3 text-[15px] outline-none transition placeholder:text-stone-400 focus:ring-4 focus:ring-emerald-900/10";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isLogin = mode === "login";
  const [state, action, pending] = useActionState(isLogin ? login : signup, undefined);
  const [show, setShow] = useState(false);

  const [year, setYear] = useState<number>(2026);

useEffect(() => {
  setYear(new Date().getFullYear());
}, []);

  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      {/* Brand panel */}
      <aside className="relative hidden overflow-hidden bg-emerald-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-800/40" />
        <div className="absolute -bottom-32 -left-16 h-96 w-96 rounded-full bg-emerald-900/60" />

        <div className="relative flex items-center gap-2.5 text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-400 text-emerald-950">
            <Check className="h-5 w-5" />
          </span>
          aki-warmup
        </div>

        <div className="relative">
          <h2 className="max-w-md text-4xl font-semibold leading-tight tracking-tight">
            Get things done, one tick at a time.
          </h2>
          <p className="mt-3 max-w-sm text-emerald-100/70">
            Simple lists that follow you on every device.
          </p>

          <div className="mt-10 max-w-sm space-y-3 rounded-2xl bg-white/10 p-5 backdrop-blur">
            {[
              ["Plan the week", true],
              ["Review pull requests", true],
              ["Ship the warm-up app", false],
            ].map(([label, done]) => (
              <div key={String(label)} className="flex items-center gap-3">
                <span className={`grid h-5 w-5 place-items-center rounded-md border ${
                  done ? "border-emerald-400 bg-emerald-400 text-emerald-950" : "border-white/40"}`}>
                  {done && <Check className="h-3 w-3" />}
                </span>
                <span className={done ? "text-white/50 line-through" : ""}>{label}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-emerald-100/50">© {year} aki-warmup</p>
      </aside>

      {/* Form side */}
      <section className="flex items-center justify-center px-5 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-2.5 text-lg font-semibold lg:hidden">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-900 text-white">
              <Check className="h-5 w-5" />
            </span>
            aki-warmup
          </div>

          <h1 className="text-3xl font-semibold tracking-tight">
            {isLogin ? "Welcome back" : "Create your account"}
          </h1>
          <p className="mt-2 text-stone-500">
            {isLogin ? "Log in to see your lists." : "It takes less than a minute."}
          </p>

          <form action={action} noValidate className="mt-8 space-y-5">
            {state?.message && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {state.message}
              </p>
            )}

            <div>
              <label htmlFor="email" className="text-sm font-medium">Email</label>
              <input
                id="email" name="email" type="email" autoComplete="email"
                placeholder="you@example.com" defaultValue={state?.email}
                aria-invalid={!!state?.errors?.email}
                className={`${input} ${state?.errors?.email ? "border-red-400" : "border-stone-300 focus:border-emerald-900"}`}
              />
              {state?.errors?.email && <p className="mt-1.5 text-sm text-red-600">{state.errors.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-medium">Password</label>
              <div className="relative">
                <input
                  id="password" name="password" type={show ? "text" : "password"}
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  placeholder={isLogin ? "Your password" : "At least 8 characters"}
                  aria-invalid={!!state?.errors?.password}
                  className={`${input} pr-16 ${state?.errors?.password ? "border-red-400" : "border-stone-300 focus:border-emerald-900"}`}
                />
                <button
                  type="button" onClick={() => setShow((s) => !s)}
                  className="absolute right-3 top-1/2 mt-[3px] -translate-y-1/2 text-sm font-medium text-stone-500 hover:text-stone-900"
                >
                  {show ? "Hide" : "Show"}
                </button>
              </div>
              {state?.errors?.password && <p className="mt-1.5 text-sm text-red-600">{state.errors.password}</p>}
            </div>

            <button
              disabled={pending}
              className="w-full rounded-xl bg-emerald-900 py-3.5 font-medium text-white transition hover:bg-emerald-800 active:scale-[0.99] disabled:opacity-60"
            >
              {pending ? "Please wait…" : isLogin ? "Log in" : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-stone-600">
            {isLogin ? "New here? " : "Already have an account? "}
            <Link href={isLogin ? "/auth/signup" : "/auth/login"}
              className="font-semibold text-emerald-900 underline-offset-4 hover:underline">
              {isLogin ? "Create an account" : "Log in"}
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}