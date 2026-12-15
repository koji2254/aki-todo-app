import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4 text-center">
      <div>
        <h1 className="text-5xl font-semibold tracking-tight">404</h1>
        <p className="mt-2 text-stone-500">That page doesn't exist, or it isn't yours.</p>
        <Link href="/app/lists" className="mt-6 inline-block rounded-xl bg-emerald-900 px-5 py-3 font-medium text-white hover:bg-emerald-800">
          Back to my lists
        </Link>
      </div>
    </main>
  );
}