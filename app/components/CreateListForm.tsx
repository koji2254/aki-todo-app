"use client";

import { useState, useTransition } from "react";
import { createList } from "@/app/actions/lists";

export default function CreateListForm() {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [pending, start] = useTransition();

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    start(async () => {
      const r = await createList(name);
      if (r.error) setError(r.error);
      else setName("");
    });
  }

  return (
    <form onSubmit={submit}>
      <div className="flex gap-2">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New list name, e.g. Groceries"
          aria-label="New list name"
          className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-900 focus:ring-4 focus:ring-emerald-900/10"
        />
        <button
          disabled={pending}
          className="rounded-xl bg-emerald-900 px-5 font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
        >
          {pending ? "Adding…" : "Add list"}
        </button>
      </div>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </form>
  );
}