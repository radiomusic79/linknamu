import { getDb } from "@/lib/mongodb";

type LinkClick = {
  _id: string; // 링크 id
  count: number;
};

function collection() {
  return getDb().collection<LinkClick>("link_clicks");
}

export async function getClickCounts(): Promise<Record<string, number>> {
  const docs = await collection().find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

/** 방문 횟수를 1 늘리고, 늘어난 뒤의 값을 반환 */
export async function incrementClickCount(id: string): Promise<number> {
  const doc = await collection().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  if (!doc) {
    throw new Error(`방문 횟수를 저장하지 못했습니다: ${id}`);
  }
  return doc.count;
}
