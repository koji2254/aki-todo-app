"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { deleteList, renameList } from "@/app/actions/lists";
import ConfirmDialog from "./ConfirmDialog";

type ListData = { id: string; name: string; openCount: number; totalCount: number };

export default function ListCard({ list }: { list: ListData }) {
  const [renaming, setRenaming] = useState(false);
  const [name, setName] = useState(list.name);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  function saveRename(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    start(async () => {
      const r = await renameList(list.id, name);
      if (r.error) setError(r.error);
      else setRenaming(false);
    });
  }

  function confirmDelete() {
    start(async () => {
      await deleteList(list.id);
      setConfirming(false);
    });
  }

  const status =
  list.totalCount === 0 ? "No items yet" : list.openCount === 0 ? "All done 🎉" : `${list.openCount} open`;

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      {renaming ? (
        <form onSubmit={saveRename}>
          <input
            autoFocus value={name} onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === "Escape" && setRenaming(false)}
            aria-label="List name"
            className="w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-emerald-900"
          />
          {error && <p role="alert" className="mt-1 text-sm text-red-600">{error}</p>}
          <div className="mt-3 flex gap-2 text-sm">
            <button disabled={pending} className="rounded-lg bg-emerald-900 px-3 py-1.5 font-medium text-white disabled:opacity-60">Save</button>
            <button type="button" onClick={() => setRenaming(false)} className="rounded-lg border border-stone-300 px-3 py-1.5 font-medium">Cancel</button>
          </div>
        </form>
      ) : (
        <>
          <Link href={`/app/lists/${list.id}`} className="block">
            <h2 className="truncate text-lg font-semibold">{list.name}</h2>
            <p className="mt-1 text-sm text-stone-500">
              {status}
              {list.totalCount > 0 && ` · ${list.totalCount} total`}
            </p>
          </Link>
          <div className="mt-4 flex gap-3 text-sm">
            <button onClick={() => { setName(list.name); setRenaming(true); }} className="font-medium text-stone-600 hover:text-stone-900">
              Rename
            </button>
            <button onClick={() => setConfirming(true)} className="font-medium text-red-600 hover:text-red-700">
              Delete
            </button>
          </div>
        </>
      )}

      {confirming && (
        <ConfirmDialog
          title="Delete this list?"
          message={`"${list.name}" and all its items will be permanently deleted.`}
          confirmLabel="Delete list"
          pending={pending}
          onConfirm={confirmDelete}
          onCancel={() => setConfirming(false)}
        />
      )}
    </div>
  );
}