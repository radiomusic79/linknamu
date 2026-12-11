import { MongoClient } from "mongodb";

// 개발 중 핫 리로드로 모듈이 다시 실행돼도 연결을 재사용하도록 전역에 보관
const globalForMongo = globalThis as typeof globalThis & {
  mongoClient?: MongoClient;
};

export function getDb() {
  if (!globalForMongo.mongoClient) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
      throw new Error("MONGODB_URI 환경변수가 설정되지 않았습니다.");
    }
    globalForMongo.mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
  }
  return globalForMongo.mongoClient.db("linknamu");
}
