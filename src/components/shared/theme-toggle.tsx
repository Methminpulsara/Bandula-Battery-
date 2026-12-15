"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "bandula-theme";

export default function ThemeToggle({ isSi = false }: { isSi?: boolean }) {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggleTheme() {
    const nextDark = !isDark;
    setIsDark(nextDark);
    document.documentElement.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem(STORAGE_KEY, nextDark ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isSi
          ? isDark
            ? "ආලෝකමත් තේමාවට මාරු වන්න"
            : "අඳුරු තේමාවට මාරු වන්න"
          : isDark
            ? "Switch to light theme"
            : "Switch to dark theme"
      }
      title={
        isSi
          ? isDark
            ? "ආලෝකමත් තේමාව"
            : "අඳුරු තේමාව"
          : isDark
            ? "Light theme"
            : "Dark theme"
      }
      className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-xl border border-[#E2DED5] dark:border-white/15 bg-[#F5F2EB] dark:bg-[#232832] text-[#17191C] dark:text-[#F5F2EB] hover:border-[#0302CF] dark:hover:border-[#6B85FF] transition-colors shrink-0"
    >
      {mounted && isDark ? (
        <Sun className="h-4 w-4 text-[#F81E0E]" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-[#0302CF]" aria-hidden="true" />
      )}
    </button>
  );
}
