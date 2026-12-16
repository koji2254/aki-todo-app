import Link from "next/link";
import { logout } from "@/app/actions/auth";
import { requireUser } from "@/app/lib/dal";
import ThemeToggle from "@/app/components/ThemeToggle";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b border-[#ffffff]/10 bg-emerald-950 text-[#ffffff] shadow-sm">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 py-3">
          <Link href="/app/lists" className="flex items-center gap-2 font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-400 text-emerald-950">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M5 12l5 5L20 7" /></svg>
            </span>
            aki-warmup
          </Link>

          <div className="flex items-center gap-2 text-sm">
            <span className="mr-1 hidden text-emerald-100/70 sm:inline">{user.email}</span>
            <ThemeToggle className="border-[#ffffff]/20 bg-[#ffffff]/10 text-[#ffffff] hover:bg-[#ffffff]/20" />
            <form action={logout}>
              <button className="rounded-lg border border-[#ffffff]/20 bg-[#ffffff]/10 px-3 py-1.5 font-medium text-[#ffffff] hover:bg-[#ffffff]/20">
                Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-4 py-8">{children}</main>
    </div>
  );
}