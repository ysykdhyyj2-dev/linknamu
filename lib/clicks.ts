import { getDb } from "@/lib/mongodb";

// 링크 하나당 문서 하나: { _id: "github", count: 12 }
export type Clicks = Record<string, number>;

async function clicksCollection() {
  return (await getDb()).collection<{ _id: string; count: number }>("clicks");
}

export async function readClicks(): Promise<Clicks> {
  const docs = await (await clicksCollection()).find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

// 동시에 여러 번 눌려도 서로 덮어쓰지 않도록 DB가 직접 1을 더합니다.
export async function addClick(id: string): Promise<number> {
  const doc = await (await clicksCollection()).findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 1;
}
