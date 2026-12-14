import { requireUser } from "@/app/lib/dal";
import { getLists } from "@/app/lib/data";
import CreateListForm from "@/app/components/CreateListForm";
import ListCard from "@/app/components/ListCard";

export const instant = false;

export default async function ListsPage() {
  const user = await requireUser();
  const lists = await getLists(user.id);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">Your lists</h1>
      <p className="mt-1 text-stone-500">Create a list, then add things to tick off.</p>

      <div className="mt-6">
        <CreateListForm />
      </div>

      {lists.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-stone-300 p-10 text-center text-stone-500">
          No lists yet. Create your first one above.
        </div>
      ) : (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {lists.map((l) => (
            <ListCard key={l.id} list={l} />
          ))}
        </div>
      )}
    </div>
  );
}