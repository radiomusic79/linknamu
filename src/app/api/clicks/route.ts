import { connection } from "next/server";
import { getClickCounts } from "@/lib/clicks";

export async function GET() {
  // 빌드 시 프리렌더링하지 않고 요청마다 DB를 조회
  await connection();

  try {
    return Response.json(await getClickCounts());
  } catch (error) {
    console.error("방문 횟수 조회 실패:", error);
    return Response.json(
      { error: "방문 횟수를 불러오지 못했습니다." },
      { status: 500 },
    );
  }
}
