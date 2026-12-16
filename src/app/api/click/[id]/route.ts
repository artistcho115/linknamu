import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";

const COLLECTION = "clicks";

// 클릭 집계 키는 URL-safe 한 짧은 문자열만 허용한다
function isValidId(id: string): boolean {
  return /^[a-zA-Z0-9_-]{1,64}$/.test(id);
}

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!isValidId(params.id)) {
    return NextResponse.json({ error: "invalid id" }, { status: 400 });
  }

  try {
    const db = await getDb();
    const doc = db ? await db.collection(COLLECTION).findOne({ id: params.id }) : null;
    return NextResponse.json({ clicks: doc?.count ?? 0 });
  } catch (error) {
    console.error("[clicks] 조회 실패:", error);
    return NextResponse.json({ clicks: 0 });
  }
}

export async function POST(_req: NextRequest, { params }: { params: { id: string } }) {
  if (!isValidId(params.id)) {
    return NextResponse.json({ error: "invalid id" }, { status: 400 });
  }

  try {
    const db = await getDb();
    // MongoDB 미설정 시에도 링크 이동 자체는 계속 동작한다
    if (!db) {
      return NextResponse.json({ clicks: 0 });
    }

    const result = await db.collection(COLLECTION).findOneAndUpdate(
      { id: params.id },
      { $inc: { count: 1 } },
      { upsert: true, returnDocument: "after" },
    );
    return NextResponse.json({ clicks: result?.count ?? 1 });
  } catch (error) {
    console.error("[clicks] 집계 실패:", error);
    return NextResponse.json({ clicks: 0 });
  }
}