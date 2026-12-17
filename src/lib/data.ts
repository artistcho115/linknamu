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
  { id: "instagram", title: "Instagram", url: "https://instagram.com/kimclo", emoji: "📸", description: "바이브 공유" },
];