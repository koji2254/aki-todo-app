export const instant = false;

import { logout } from "@/app/actions/auth";
import { requireUser } from "@/app/lib/dal";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white/60 backdrop-blur bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
          <span className="font-semibold">aki-warmup</span>
          <form action={logout} className="flex items-center gap-3 text-sm">
            <span className="hidden text-gray-500 sm:inline">{user.email}</span>
            <button className="rounded-md border px-3 py-1.5 hover:bg-gray-100">Log out</button>
          </form>
        </div>
      </header>
      <main className="mx-auto max-w-2xl p-4">{children}</main>
    </div>
  );
}