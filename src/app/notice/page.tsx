import Link from "next/link";
import type { Metadata } from "next";
import DarkModeToggle from "@/components/DarkModeToggle";
import NoticeBoard from "@/components/NoticeBoard";
import { notices } from "@/lib/data";

export const metadata: Metadata = {
  title: "공지사항 · 링크나무",
  description: "링크나무의 공지사항 게시판",
};

export default function NoticePage() {
  return (
    <main className="flex min-h-screen justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 px-4 py-8 dark:from-[#1c1917] dark:via-[#151210] dark:to-[#0c0a09] sm:py-16">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-between pb-4">
          <Link
            href="/"
            className="text-sm text-zinc-500 transition hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200"
          >
            ← 메인으로
          </Link>
          <DarkModeToggle />
        </div>

        {/* 메인 페이지와 같은 유리 질감 카드 안에 공지사항 게시판 */}
        <div className="rounded-3xl border border-white/60 bg-white/60 px-6 py-8 shadow-xl backdrop-blur-2xl dark:border-white/10 dark:bg-white/[0.06]">
          <h1 className="mb-4 text-xl font-bold text-zinc-900 dark:text-zinc-100">공지사항</h1>
          <NoticeBoard notices={notices} />
        </div>
      </div>
    </main>
  );
}