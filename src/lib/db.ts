import { MongoClient, type Db } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = process.env.MONGODB_DB || "linknamu";

// 개발 중 Hot Reload로 클라이언트가 중복 생성되는 것을 막기 위한 전역 캐시
declare global {
  // eslint-disable-next-line no-var
  var __linknamuMongoClient: MongoClient | undefined;
}

export async function getDb(): Promise<Db | null> {
  if (!MONGODB_URI) {
    // 환경 변수가 없으면 클릭 집계를 비활성화하고 앱은 계속 동작한다
    return null;
  }

  if (globalThis.__linknamuMongoClient) {
    return globalThis.__linknamuMongoClient.db(DB_NAME);
  }

  const client = new MongoClient(MONGODB_URI);
  await client.connect();
  globalThis.__linknamuMongoClient = client;
  return client.db(DB_NAME);
}