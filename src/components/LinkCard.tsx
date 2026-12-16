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

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={trackClick}
      className="group flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 transition hover:border-zinc-300 hover:bg-white hover:shadow-sm dark:border-zinc-800 dark:bg-zinc-800/50 dark:hover:bg-zinc-800"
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
          <span className="rounded-full bg-zinc-200/70 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
            클릭 {clicks}
          </span>
        )}
        <span aria-hidden>↗</span>
      </span>
    </a>
  );
}