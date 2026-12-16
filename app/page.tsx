import Link from "next/link";
import { redirect } from "next/navigation";
import ThemeToggle from "@/app/components/ThemeToggle";
import { Suspense } from "react";
import { getUser } from "@/app/lib/dal";

async function RedirectIfSignedIn() {
  if (await getUser()) redirect("/app/lists");
  return null;
}


// Set to true to skip the landing page. Visitors go to /app/lists,
// and signed-out users are then sent on to the login page.
const SKIP_LANDING = false;

const Check = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"
    strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
    <path d="M5 12l5 5L20 7" />
  </svg>
);

const FEATURES = [
  { title: "Lists that stay in sync", text: "Your lists live on the server, so every device shows the same thing." },
  { title: "Tick things off", text: "Mark items done, edit them any time, and see what's still open at a glance." },
  { title: "Private by design", text: "Your lists are yours alone. Nobody else can see or change them." },
];

const SAMPLE: [string, boolean][] = [
  ["Plan the week", true],
  ["Reply to emails", true],
  ["Finish the project", false],
  ["Book a dentist visit", false],
];

export default function Home() {
  if (SKIP_LANDING) redirect("/app/lists");

  return (
    <div className="min-h-screen">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
        <Link href="/" className="flex items-center gap-2 text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-900 text-white">
            <Check className="h-5 w-5" />
          </span>
          aki-warmup
        </Link>
        <div className="flex items-center gap-2 text-sm">
          <ThemeToggle />
          <Link href="/auth/login" className="rounded-lg px-3 py-2 font-medium hover:bg-stone-100">Sign in</Link>
          <Link href="/auth/signup" className="rounded-lg bg-emerald-900 px-4 py-2 font-medium text-white hover:bg-emerald-800">
            Sign up
          </Link>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-5">
        <section className="grid items-center gap-12 py-12 md:grid-cols-2 md:py-20">
          <div>
            <p className="inline-block rounded-full border border-stone-300 bg-white px-3 py-1 text-xs font-medium text-stone-600">
              Simple. Fast. Yours.
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Get things done, one tick at a time.
            </h1>
            <p className="mt-4 max-w-md text-lg text-stone-500">
              A clean to-do app. Make lists, add tasks, tick them off, and pick up where you left off on any device.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/app/lists" className="rounded-xl bg-emerald-900 px-6 py-3.5 font-medium text-white transition hover:bg-emerald-800">
                + Add a task
              </Link>
              <Link href="/auth/signup" className="rounded-xl border border-stone-300 bg-white px-6 py-3.5 font-medium transition hover:bg-stone-50">
                Create free account
              </Link>
            </div>
            <p className="mt-4 text-sm text-stone-500">
              Already have an account?{" "}
              <Link href="/auth/login" className="font-semibold text-emerald-900 underline-offset-4 hover:underline">Sign in</Link>
            </p>
          </div>

          {/* Static preview */}
          <div className="rounded-3xl border border-stone-200 bg-white p-6 shadow-xl shadow-emerald-900/5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">This week</h2>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">2 open</span>
            </div>
            <ul className="mt-4 space-y-3">
              {SAMPLE.map(([label, done]) => (
                <li key={label} className="flex items-center gap-3">
                  <span className={`grid h-6 w-6 place-items-center rounded-md border-2 ${
                    done ? "border-emerald-900 bg-emerald-900 text-white" : "border-stone-400 bg-white"}`}>
                    {done && <Check className="h-4 w-4" />}
                  </span>
                  <span className={done ? "text-stone-400 line-through" : ""}>{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid gap-4 pb-20 sm:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-stone-200 bg-white p-6">
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-stone-500">{f.text}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-stone-200 py-6 text-center text-sm text-stone-500">
        © 2026 aki-warmup
      </footer>
    </div>
  );
}