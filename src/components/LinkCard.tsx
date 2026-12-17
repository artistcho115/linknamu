"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/lib/data";

export default function LinkCard({ link }: { link: LinkItem }) {
  const [clicks, setClicks] = useState<number | null>(null);

  // 카드가 열릴 때 현재 클릭 수를 가져온다
  useEffect(() => {
    fetch(`/api/click/${link.id}`)
      .then((res) => res.json())
      .then((data: { clicks: number }) => setClicks(data.clicks))
      .catch(() => setClicks(0));
  }, [link.id]);

  // 클릭 집계는 서버로 sendBeacon(네비게이션과 무관하게 전송 보장),
  // 화면에는 낙관적으로 즉시 반영한다
  const trackClick = () => {
    setClicks((prev) => (prev ?? 0) + 1);
    navigator.sendBeacon(`/api/click/${link.id}`);
  };

  // 내부 링크(예: /notice 게시판)는 같은 탭에서, 외부 링크는 새 탭에서 열린다
  const isInternal = link.url.startsWith("/");

  return (
    <a
      href={link.url}
      target={isInternal ? undefined : "_blank"}
      rel={isInternal ? undefined : "noopener noreferrer"}
      onClick={trackClick}
      className="group flex items-center justify-between gap-3 rounded-2xl border border-white/50 bg-white/40 px-4 py-3 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-white/70 hover:bg-white/60 hover:shadow-md dark:border-white/10 dark:bg-white/[0.07] dark:hover:border-white/20 dark:hover:bg-white/[0.14]"
    >
      <span className="flex items-center gap-3">
        <span aria-hidden className="text-lg">
          {link.emoji}
        </span>
        <span>
          <span className="block font-semibold text-zinc-900 dark:text-zinc-100">{link.title}</span>
          {link.description && (
            <span className="block text-xs text-zinc-500 dark:text-zinc-400">{link.description}</span>
          )}
        </span>
      </span>

      <span className="flex items-center gap-2 text-sm text-zinc-400 dark:text-zinc-500">
        {clicks !== null && (
          <span className="rounded-full bg-white/50 px-2 py-0.5 text-xs text-zinc-600 dark:bg-white/10 dark:text-zinc-300">
            클릭 {clicks}
          </span>
        )}
        {!isInternal && <span aria-hidden>↗</span>}
      </span>
    </a>
  );
}