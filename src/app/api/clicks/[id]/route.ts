import { links } from "@/data/profile";
import { incrementClickCount } from "@/lib/clicks";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  // 등록된 링크만 집계
  if (!links.some((link) => link.id === id && link.url)) {
    return Response.json({ error: "없는 링크입니다." }, { status: 404 });
  }

  try {
    return Response.json({ count: await incrementClickCount(id) });
  } catch (error) {
    console.error("방문 횟수 저장 실패:", error);
    return Response.json(
      { error: "방문 횟수를 저장하지 못했습니다." },
      { status: 500 },
    );
  }
}
