import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

const COLLECTION = "notices";

// 게시글 id는 UUID(또는 스타터 id) 형태로, URL-safe 한 문자열만 허용한다
function isValidId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{1,64}$/.test(id);
}

// 본문을 펼칠 때 호출 — 조회수를 1 증가시킨다 (sendBeacon으로 fire-and-forget)
export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!isValidId(params.id)) {
    return NextResponse.json({ error: "invalid id" }, { status: 400 });
  }

  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json({ ok: false });
    }

    await db.collection(COLLECTION).updateOne({ id: params.id }, { $inc: { views: 1 } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[notices] 조회수 집계 실패:", error);
    return NextResponse.json({ ok: false });
  }
}