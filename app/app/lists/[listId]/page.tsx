import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/app/lib/dal";
import { getItems, getList } from "@/app/lib/data";
import ItemsPanel from "@/app/components/ItemsPanel";

export const instant = false;

export default async function ListPage({ params }: { params: Promise<{ listId: string }> }) {
  const { listId } = await params;
  const user = await requireUser();

  const list = await getList(user.id, listId);
  if (!list) notFound();

  const items = await getItems(list.id);
  const open = items.filter((i) => !i.done).length;

  return (
    <div>
      <Link href="/app/lists" className="text-sm font-medium text-stone-500 hover:text-stone-900">
        ← All lists
      </Link>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">{list.name}</h1>
      <p className="mt-1 text-stone-500">
        {items.length === 0 ? "No items yet" : open === 0 ? "Everything is done 🎉" : `${open} open`}
      </p>
      <div className="mt-6">
        <ItemsPanel listId={list.id} items={items} />
      </div>
    </div>
  );
}