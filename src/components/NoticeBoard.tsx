"use client";

import { Fragment, useState } from "react";
import type { Notice } from "@/lib/data";

export default function NoticeBoard({ notices }: { notices: Notice[] }) {
  // 제목을 누르면 본문이 펼쳐지고, 같은 제목을 다시 누르면 접힌다
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <table className="w-full text-sm">
      <thead>
        <tr className="border-b border-white/40 text-xs text-zinc-500 dark:border-white/10 dark:text-zinc-400">
          <th className="pb-2 text-left font-medium">제목</th>
          <th className="pb-2 text-center font-medium">작성자</th>
          <th className="pb-2 text-center font-medium">작성일</th>
          <th className="pb-2 text-right font-medium">조회수</th>
        </tr>
      </thead>
      <tbody>
        {notices.map((notice) => (
          <Fragment key={notice.id}>
            <tr className="border-b border-white/30 transition hover:bg-white/30 dark:border-white/10 dark:hover:bg-white/[0.04]">
              <td className="py-3 pr-2">
                <button
                  type="button"
                  onClick={() => toggle(notice.id)}
                  aria-expanded={openId === notice.id}
                  className="font-semibold text-zinc-900 transition hover:text-orange-600 dark:text-zinc-100 dark:hover:text-orange-300"
                >
                  {notice.title}
                </button>
              </td>
              <td className="whitespace-nowrap py-3 text-center text-zinc-600 dark:text-zinc-300">
                {notice.author}
              </td>
              <td className="whitespace-nowrap py-3 text-center text-zinc-500 dark:text-zinc-400">
                {notice.date}
              </td>
              <td className="py-3 text-right text-zinc-500 dark:text-zinc-400">{notice.views}</td>
            </tr>
            {openId === notice.id && (
              <tr>
                <td colSpan={4} className="pb-3">
                  {/* 본문: 카드 안의 작은 유리 패널 */}
                  <div className="whitespace-pre-line rounded-xl border border-white/50 bg-white/50 px-4 py-3 text-sm leading-relaxed text-zinc-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.07] dark:text-zinc-300">
                    {notice.body}
                  </div>
                </td>
              </tr>
            )}
          </Fragment>
        ))}
      </tbody>
    </table>
  );
}