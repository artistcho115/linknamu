import DarkModeToggle from "@/components/DarkModeToggle";
import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/lib/data";

export default function Home() {
  return (
    <main className="flex min-h-screen justify-center bg-zinc-100 px-4 py-8 dark:bg-zinc-950 sm:py-16">
      <div className="w-full max-w-sm">
        <div className="flex justify-end pb-4">
          <DarkModeToggle />
        </div>

        {/* 와이어프레임처럼 전체 화면을 하나의 둥근 카드 안으로 감싼다 */}
        <div className="rounded-3xl border border-zinc-200 bg-white px-6 py-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <Profile profile={profile} />

          <ul className="mt-8 space-y-3">
            {links.map((link) => (
              <li key={link.id}>
                <LinkCard link={link} />
              </li>
            ))}
          </ul>
        </div>

        <footer className="mt-6 text-center text-xs text-zinc-500 dark:text-zinc-400">
          링크나무 — 하나의 URL로 모든 링크를
        </footer>
      </div>
    </main>
  );
}