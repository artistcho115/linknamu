import { NextRequest, NextResponse } from "next/server";
import { randomUUID } from "crypto";
import { getDb } from "@/lib/db";
import { profile } from "@/lib/data";

const COLLECTION = "notices";

// 컬렉션이 비어 있을 때(첫 배포 등) 들어가는 스타터 공지 —
// 이후에는 사용자가 글쓰기로 등록한 콘텐츠가 계속 보관된다
const STARTER_NOTICES = [
  {
    id: "hello",
    title: "링크나무 공지사항이 추가되었습니다",
    author: "백기사",
    date: "2026-12-17T00:00:00.000Z",
    views: 128,
    body: "이제 이 페이지에서 공지사항을 확인할 수 있어요. 제목을 누르면 내용이 펼쳐지고, 같은 제목을 다시 누르면 접힙니다.",
  },
  {
    id: "renewal",
    title: "프로필과 디자인이 리뉴얼되었어요",
    author: "백기사",
    date: "2026-12-16T00:00:00.000Z",
    views: 86,
    body: "따뜻한 톤의 그라데이션 배경과 유리 질감 카드, Pretendard 폰트로 새로 단장했습니다. 호버 효과는 절제된 정도로만 다듬었어요.",
  },
  {
    id: "avatar",
    title: "프로필 사진이 교체되었습니다",
    author: "백기사",
    date: "2026-12-15T00:00:00.000Z",
    views: 54,
    body: "원형 프로필 사진이 whiteknight.png로 새로 교체되었습니다. 은은한 그림자로 입체감도 더했어요.",
  },
];

// 사용자 입력을 $regex에 그대로 넣으면 special character로 오류가 나므로 escape 한다
function escapeRegex(input: string): string {
  return input.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function GET(req: NextRequest) {
  try {
    const db = await getDb();
    // DB 미설정 시에도 빈 목록으로 앱은 동작한다 (클릭 집계와 동일한 정책)
    if (!db) {
      return NextResponse.json({ notices: [] });
    }

    const col = db.collection(COLLECTION);

    // 컬렉션이 비어 있으면 스타터 공지 inserted
    const count = await col.countDocuments({});
    if (count === 0) {
      await col.insertMany(STARTER_NOTICES);
    }

    // 검색: 제목/본문에서 대소문자 무시 부분 일치
    const q = (req.nextUrl.searchParams.get("q") ?? "").trim();
    const keyword = q ? new RegExp(escapeRegex(q), "i") : null;
    const filter = keyword ? { $or: [{ title: keyword }, { body: keyword }] } : {};

    const docs = await col.find(filter).sort({ date: -1 }).toArray();
    return NextResponse.json({ notices: docs });
  } catch (error) {
    console.error("[notices] 조회 실패:", error);
    return NextResponse.json({ notices: [] });
  }
}

export async function POST(req: NextRequest) {
  try {
    const db = await getDb();
    if (!db) {
      return NextResponse.json({ error: "데이터베이스가 설정되지 않았어요." }, { status: 500 });
    }

    const payload = await req.json().catch(() => null);
    const title = typeof payload?.title === "string" ? payload.title.trim() : "";
    const body = typeof payload?.body === "string" ? payload.body.trim() : "";

    if (!title || !body) {
      return NextResponse.json({ error: "제목과 본문을 모두 입력해주세요." }, { status: 400 });
    }
    if (title.length > 100 || body.length > 5000) {
      return NextResponse.json({ error: "제목은 100자, 본문은 5,000자까지 작성할 수 있어요." }, { status: 400 });
    }

    // 공지사항은 프로필 이름(백기사) 명의로 등록된다
    const notice = {
      id: randomUUID(),
      title,
      author: profile.name,
      date: new Date().toISOString(),
      views: 0,
      body,
    };

    await db.collection(COLLECTION).insertOne(notice);
    return NextResponse.json({ notice }, { status: 201 });
  } catch (error) {
    console.error("[notices] 등록 실패:", error);
    return NextResponse.json({ error: "등록에 실패했어요. 잠시 후 다시 시도해주세요." }, { status: 500 });
  }
}