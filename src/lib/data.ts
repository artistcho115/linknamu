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

export interface Notice {
  id: string;
  title: string;
  author: string;
  date: string; // 표시용 문자열 ("2026. 12. 17")
  views: number;
  body: string;
}

// 공지사항 게시판 샘플 데이터 — 제목을 누르면 body(본문)가 펼쳐진다
export const notices: Notice[] = [
  {
    id: "hello",
    title: "링크나무 공지사항이 추가되었습니다",
    author: "백기사",
    date: "2026. 12. 17",
    views: 128,
    body: "이제 이 페이지에서 공지사항을 확인할 수 있어요. 제목을 누르면 내용이 펼쳐지고, 같은 제목을 다시 누르면 접힙니다.",
  },
  {
    id: "renewal",
    title: "프로필과 디자인이 리뉴얼되었어요",
    author: "백기사",
    date: "2026. 12. 16",
    views: 86,
    body: "따뜻한 톤의 그라데이션 배경과 유리 질감 카드, Pretendard 폰트로 새로 단장했습니다. 호버 효과는 절제된 정도로만 다듬었어요.",
  },
  {
    id: "avatar",
    title: "프로필 사진이 교체되었습니다",
    author: "백기사",
    date: "2026. 12. 15",
    views: 54,
    body: "원형 프로필 사진이 whiteknight.png로 새로 교체되었습니다. 은은한 그림자로 입체감도 더했어요.",
  },
];