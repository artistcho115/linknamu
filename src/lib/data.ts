export interface Profile {
  name: string;
  bio: string;
  avatarUrl?: string;
}

export interface LinkItem {
  id: string; // 클릭 집계 키로 사용됨 (URL-safe)
  title: string;
  url: string;
  description?: string;
  emoji: string;
}

// 와이어프레임의 personas를 그대로 반영한 기본 데이터
export const profile: Profile = {
  name: "백기사",
  bio: "클라우드 바이브",
  avatarUrl: "/whiteknight.png",
};

export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/kimclo", emoji: "🐙", description: "코드 저장소" },
  { id: "blog", title: "기술 블로그", url: "https://blog.kimclo.dev", emoji: "✍️", description: "클라우드 이야기" },
  // Instagram 버튼은 공지사항 게시판 페이지(/notice)로 연결한다
  { id: "instagram", title: "Instagram", url: "/notice", emoji: "📸", description: "공지사항 게시판" },
];

// 공지사항 데이터 형태 — 실제 데이터는 MongoDB "notices" 컬렉션에 보관된다
// (조회/검색/등록: src/app/api/notices/route.ts, 조회수 집계: src/app/api/notices/[id]/view/route.ts)
export interface Notice {
  id: string;
  title: string;
  author: string;
  date: string; // ISO 문자열 — 클라이언트에서 "2026. 12. 17" 형태로 표시
  views: number;
  body: string;
}