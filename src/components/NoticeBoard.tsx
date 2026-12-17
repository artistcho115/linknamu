"use client";

import { Fragment, useCallback, useEffect, useState, type FormEvent } from "react";
import type { Notice } from "@/lib/data";

// 입력 필드(제목/본문) 공용 스타일 — 유리 질감 유지
const fieldClass =
  "w-full rounded-lg border border-white/50 bg-white/60 px-3 py-2 text-sm text-zinc-900 outline-none transition focus:border-white/80 dark:border-white/10 dark:bg-white/10 dark:text-zinc-100 dark:focus:border-white/25";

export default function NoticeBoard() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  // 목록 불러오기 — q가 있으면 서버(MongoDB)에서 제목/본문 검색
  const load = useCallback(async (q: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/notices${q ? `?q=${encodeURIComponent(q)}` : ""}`);
      const data = await res.json();
      setNotices(data.notices ?? []);
    } catch {
      // 실패 시 빈 목록으로 조용히 폴백 (클릭 집계와 동일한 정책)
      setNotices([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // 검색어 변경 시 300ms 디바운스로 서버 검색 (첫 로드는 q=""라 즉시 실행)
  useEffect(() => {
    const t = setTimeout(() => load(query), query ? 300 : 0);
    return () => clearTimeout(t);
  }, [query, load]);

  // 본문 펼침/접기 — 펼칠 때 화면에는 즉시 +1, 서버에는 sendBeacon으로 집계
  const toggle = (id: string) => {
    const opening = openId !== id;
    setOpenId((prev) => (prev === id ? null : id));
    if (opening) {
      setNotices((prev) => prev.map((n) => (n.id === id ? { ...n, views: n.views + 1 } : n)));
      navigator.sendBeacon(`/api/notices/${id}/view`);
    }
  };

  // ISO 날짜 → "2026. 12. 17" (브라우저 로컬 기준)
  const formatDate = (iso: string) => {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso;
    return `${d.getFullYear()}. ${String(d.getMonth() + 1).padStart(2, "0")}. ${String(d.getDate()).padStart(2, "0")}`;
  };

  // 글쓰기 폼 상태
  const [formOpen, setFormOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const closeForm = () => {
    setFormOpen(false);
    setTitle("");
    setBody("");
    setFormError("");
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, body }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setFormError(data?.error ?? "등록에 실패했어요.");
        return;
      }
      closeForm();
      await load(query); // 새 글이 목록 상단에 반영되게 다시 불러온다
    } catch {
      setFormError("등록에 실패했어요. 잠시 후 다시 시도해주세요.");
    } finally {
      setSubmitting(false);
    }
  };

  const canSubmit = title.trim().length > 0 && body.trim().length > 0 && !submitting;

  return (
    <div className="space-y-4">
      {/* 상단: 게시판 검색 (제목·본문, 서버 검색 + 300ms 디바운스) */}
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="제목·본문으로 검색"
        aria-label="공지사항 검색"
        className="w-full rounded-xl border border-white/50 bg-white/50 px-4 py-2 text-sm text-zinc-900 shadow-sm outline-none backdrop-blur transition focus:border-white/80 placeholder:text-zinc-400 dark:border-white/10 dark:bg-white/[0.07] dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/25"
      />

      {loading && notices.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">불러오는 중…</p>
      ) : query && notices.length === 0 ? (
        <p className="py-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          “{query}”에 대한 검색 결과가 없어요.
        </p>
      ) : (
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
                    {formatDate(notice.date)}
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
      )}

      {/* 하단: 글쓰기 — 버튼을 누르면 인라인 등록 폼이 열림 */}
      {formOpen ? (
        <form
          onSubmit={submit}
          className="space-y-3 rounded-xl border border-white/50 bg-white/50 px-4 py-3 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/[0.07]"
        >
          {formError && <p className="text-xs text-red-500 dark:text-red-400">{formError}</p>}
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목"
            maxLength={100}
            className={fieldClass}
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="내용을 입력하세요"
            rows={5}
            maxLength={5000}
            className={`${fieldClass} resize-y`}
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeForm}
              className="rounded-lg border border-white/50 bg-white/40 px-3 py-2 text-sm text-zinc-600 transition hover:bg-white/60 dark:border-white/10 dark:bg-white/[0.07] dark:text-zinc-300 dark:hover:bg-white/[0.12]"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="rounded-lg border border-white/60 bg-white/70 px-3 py-2 text-sm font-semibold text-zinc-800 transition hover:bg-white/90 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/15 dark:bg-white/15 dark:text-zinc-100 dark:hover:bg-white/20"
            >
              {submitting ? "등록 중…" : "등록"}
            </button>
          </div>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setFormOpen(true)}
          className="w-full rounded-2xl border border-white/50 bg-white/40 px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm backdrop-blur-md transition hover:bg-white/60 hover:shadow dark:border-white/10 dark:bg-white/[0.07] dark:text-zinc-200 dark:hover:bg-white/[0.14]"
        >
          ✏️ 글쓰기
        </button>
      )}
    </div>
  );
}