"use client";

import { useState, useTransition } from "react";
import { addItem, deleteItem, editItem, toggleItem, clearCompleted } from "@/app/actions/items";
import ConfirmDialog from "./ConfirmDialog";

type Item = { id: string; text: string; done: boolean };

export default function ItemsPanel({ listId, items }: { listId: string; items: Item[] }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [pending, start] = useTransition();
  const [filter, setFilter] = useState<"all" | "open" | "done">("all");
  const [clearing, setClearing] = useState(false);

  function run(fn: () => Promise<{ error?: string }>, onOk?: () => void) {
    setError("");
    start(async () => {
      const r = await fn();
      if (r.error) setError(r.error);
      else onOk?.();
    });
  }

  function add(e: React.FormEvent) {
    e.preventDefault();
    run(() => addItem(listId, text), () => setText(""));
  }

  function saveEdit(id: string) {
    run(() => editItem(id, draft), () => setEditingId(null));
  }

  const visible = items.filter((i) =>
    filter === "all" ? true : filter === "open" ? !i.done : i.done
  );
  const doneCount = items.filter((i) => i.done).length;

  return (
    <div>
      <form onSubmit={add} className="flex gap-2">
        <input
          value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Add an item…" aria-label="New item"
          className="min-w-0 flex-1 rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-900 focus:ring-4 focus:ring-emerald-900/10"
        />
        <button disabled={pending} className="rounded-xl bg-emerald-900 px-5 font-medium text-white hover:bg-emerald-800 disabled:opacity-60">
          Add
        </button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}

        {items.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 text-sm">
            {(["all", "open", "done"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`rounded-lg px-3 py-1.5 font-medium capitalize transition ${
                  filter === f ? "bg-emerald-900 text-white" : "text-stone-600 hover:bg-stone-50"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          {doneCount > 0 && (
            <button
              onClick={() => setClearing(true)}
              className="text-sm font-medium text-red-600 hover:text-red-700"
            >
              Clear completed ({doneCount})
            </button>
          )}
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500">
          Nothing here yet. Add your first item above.
        </div>
      ) : visible.length === 0 ? (
        <div className="mt-4 rounded-2xl border border-dashed border-stone-300 p-8 text-center text-stone-500">
          No {filter} items.
        </div>
      ) : (
        <ul className="mt-4 divide-y ...keep your existing classes...">
          {visible.map((item) => (
            <li key={item.id} className="flex items-center gap-3 px-4 py-3">
            <button
              onClick={() => run(() => toggleItem(item.id, !item.done))}
              aria-label={item.done ? "Mark as not done" : "Mark as done"}
              aria-pressed={item.done}
              className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition ${
                item.done
                  ? "border-emerald-900 bg-emerald-900 text-white"
                  : "border-stone-400 bg-white hover:border-emerald-900 hover:bg-emerald-50"
              }`}
            >
              {item.done && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              )}
            </button>

              {editingId === item.id ? (
                <input
                  autoFocus value={draft} onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") saveEdit(item.id);
                    if (e.key === "Escape") setEditingId(null);
                  }}
                  onBlur={() => saveEdit(item.id)}
                  aria-label="Edit item"
                  className="min-w-0 flex-1 rounded-lg border border-stone-300 px-3 py-1.5 outline-none focus:border-emerald-900"
                />
              ) : (
                <span className={`min-w-0 flex-1 break-words ${item.done ? "text-stone-400 line-through" : ""}`}>
                  {item.text}
                </span>
              )}

              {editingId !== item.id && (
                <div className="flex shrink-0 gap-3 text-sm">
                  <button onClick={() => { setDraft(item.text); setEditingId(item.id); }} className="font-medium text-stone-500 hover:text-stone-900">
                    Edit
                  </button>
                  <button onClick={() => run(() => deleteItem(item.id))} className="font-medium text-red-600 hover:text-red-700">
                    Delete
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}

      {clearing && (
        <ConfirmDialog
          title="Clear completed items?"
          message={`${doneCount} done item${doneCount === 1 ? "" : "s"} will be permanently deleted.`}
          confirmLabel="Clear"
          pending={pending}
          onConfirm={() =>
            run(() => clearCompleted(listId), () => {
              setClearing(false);
              setFilter("all");
            })
          }
          onCancel={() => setClearing(false)}
        />
      )}
    </div>
  );
}