"use client";

import { useEffect, useState, useTransition } from "react";
import { addItem, clearCompleted, deleteItem, editItem, toggleItem } from "@/app/actions/items";
import ConfirmDialog from "./ConfirmDialog";

type Item = { id: string; text: string; done: boolean; dueDate: string | null };
type Filter = "all" | "open" | "done";

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });

const field =
  "rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-900 focus:ring-4 focus:ring-emerald-900/10";

export default function ItemsPanel({ listId, items }: { listId: string; items: Item[] }) {
  const [text, setText] = useState("");
  const [due, setDue] = useState("");
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState("");
  const [draftDue, setDraftDue] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [clearing, setClearing] = useState(false);
  const [today, setToday] = useState("");
  const [pending, start] = useTransition();

  useEffect(() => {
    setToday(new Date().toLocaleDateString("en-CA")); // local YYYY-MM-DD
  }, []);

  function run(fn: () => Promise<{ error?: string }>, onOk?: () => void) {
    setError("");
    start(async () => {
      const r = await fn();
      if (r.error) setError(r.error);
      else onOk?.();
    });
  }

  const visible = items.filter((i) =>
    filter === "all" ? true : filter === "open" ? !i.done : i.done
  );
  const doneCount = items.filter((i) => i.done).length;

  function saveEdit(id: string) {
    run(() => editItem(id, draft, draftDue), () => setEditingId(null));
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(() => addItem(listId, text, due), () => { setText(""); setDue(""); });
        }}
        className="flex flex-wrap items-end gap-2"
      >
        <input
          value={text} onChange={(e) => setText(e.target.value)}
          placeholder="Add an item…" aria-label="New item"
          className={`${field} min-w-0 flex-1 basis-full sm:basis-0`}
        />
        <label className="flex flex-1 flex-col gap-1 text-xs font-medium text-stone-500 sm:flex-none">
          Due date (optional)
          <input
            type="date" value={due} onChange={(e) => setDue(e.target.value)}
            className={`${field} min-h-[50px] w-full`}
          />
        </label>
        <button disabled={pending} className="rounded-xl bg-emerald-900 px-6 py-3 font-medium text-white hover:bg-emerald-800 disabled:opacity-60">
          Add
        </button>
      </form>
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}

      {items.length > 0 && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-xl border border-stone-200 bg-white p-1 text-sm">
            {(["all", "open", "done"] as const).map((f) => (
              <button
                key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
                className={`rounded-lg px-3 py-1.5 font-medium capitalize transition ${
                  filter === f ? "bg-emerald-900 text-white" : "text-stone-600 hover:bg-stone-50"}`}
              >
                {f}
              </button>
            ))}
          </div>
          {doneCount > 0 && (
            <button onClick={() => setClearing(true)} className="text-sm font-medium text-red-600 hover:text-red-700">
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
        <ul className="mt-4 divide-y divide-stone-100 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          {visible.map((item) => {
            const overdue = !!item.dueDate && !item.done && today !== "" && item.dueDate < today;
            const editing = editingId === item.id;

            return (
              <li
                key={item.id}
                className={`flex items-center gap-3 border-l-4 px-4 py-3 ${
                  overdue ? "border-red-500 bg-red-50" : "border-transparent"}`}
              >
                <button
                  onClick={() => run(() => toggleItem(item.id, !item.done))}
                  aria-label={item.done ? "Mark as not done" : "Mark as done"}
                  aria-pressed={item.done}
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 transition ${
                    item.done
                      ? "border-emerald-900 bg-emerald-900 text-white"
                      : "border-stone-400 bg-white hover:border-emerald-900 hover:bg-emerald-50"}`}
                >
                  {item.done && (
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5"
                      strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4"><path d="M5 12l5 5L20 7" /></svg>
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  {editing ? (
                    <div className="flex flex-wrap gap-2">
                      <input
                        autoFocus value={draft} onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") saveEdit(item.id);
                          if (e.key === "Escape") setEditingId(null);
                        }}
                        aria-label="Edit item"
                        className="min-w-0 flex-1 basis-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 outline-none focus:border-emerald-900 sm:basis-0"
                      />
                      <label className="flex items-center gap-2 text-xs font-medium text-stone-500">
                        Due
                        <input
                          type="date" value={draftDue} onChange={(e) => setDraftDue(e.target.value)}
                          className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm outline-none focus:border-emerald-900"
                        />
                      </label>
                    </div>
                  ) : (
                    <>
                      <span className={`break-words ${item.done ? "text-stone-400 line-through" : ""}`}>{item.text}</span>
                      {item.dueDate && (
                        <span className={`mt-1 block w-fit rounded-md px-2 py-0.5 text-xs font-medium ${
                          overdue ? "bg-red-100 text-red-700" : "bg-stone-100 text-stone-600"}`}>
                          {overdue ? "Overdue · " : "Due "}{fmt(item.dueDate)}
                        </span>
                      )}
                    </>
                  )}
                </div>

                <div className="flex shrink-0 gap-3 text-sm">
                  {editing ? (
                    <>
                      <button onClick={() => saveEdit(item.id)} disabled={pending} className="font-medium text-emerald-900 hover:underline disabled:opacity-60">Save</button>
                      <button onClick={() => setEditingId(null)} className="font-medium text-stone-500 hover:text-stone-900">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => { setDraft(item.text); setDraftDue(item.dueDate ?? ""); setEditingId(item.id); }}
                        className="font-medium text-stone-500 hover:text-stone-900"
                      >
                        Edit
                      </button>
                      <button onClick={() => run(() => deleteItem(item.id))} className="font-medium text-red-600 hover:text-red-700">
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {clearing && (
        <ConfirmDialog
          title="Clear completed items?"
          message={`${doneCount} done item${doneCount === 1 ? "" : "s"} will be permanently deleted.`}
          confirmLabel="Clear"
          pending={pending}
          onConfirm={() => run(() => clearCompleted(listId), () => { setClearing(false); setFilter("all"); })}
          onCancel={() => setClearing(false)}
        />
      )}
    </div>
  );
}