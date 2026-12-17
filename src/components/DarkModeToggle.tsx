"use client";

import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);

  // layout의 인라인 스크립트가 이미 적용한 클래스를 상태로 동기화한다
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("theme", next ? "dark" : "light");
    document.documentElement.classList.toggle("dark", next);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="rounded-full border border-white/60 bg-white/50 px-3 py-1.5 text-sm shadow-sm backdrop-blur-md transition hover:bg-white/70 hover:shadow dark:border-white/10 dark:bg-white/[0.07] dark:hover:bg-white/[0.12]"
    >
      <span aria-hidden>{isDark ? "🌙" : "☀️"}</span>
    </button>
  );
}