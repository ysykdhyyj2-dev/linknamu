import { MongoClient } from "mongodb";

// 개발 중 코드가 다시 불러와져도 연결이 계속 늘어나지 않도록 전역에 보관합니다.
const globalForMongo = globalThis as unknown as { mongoClient?: Promise<MongoClient> };

export function getClient(): Promise<MongoClient> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local을 확인하세요.");
  globalForMongo.mongoClient ??= new MongoClient(uri).connect().catch((error) => {
    globalForMongo.mongoClient = undefined; // 실패한 연결은 다음 요청에서 다시 시도합니다.
    throw error;
  });
  return globalForMongo.mongoClient;
}

export async function getDb() {
  return (await getClient()).db("linknamu");
}
