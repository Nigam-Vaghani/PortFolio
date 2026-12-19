"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(null);

  // The inline script in layout.js sets data-theme before first paint; read it back here.
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
    setTheme(next);
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
      className="fixed bottom-8 right-5 sm:bottom-10 sm:right-7 z-[90] flex h-12 w-12 items-center justify-center rounded-full neu-btn text-[var(--caramel)] cursor-pointer"
    >
      <span className={`transition-transform duration-500 ${isDark ? "rotate-0" : "-rotate-90"}`}>
        {theme === null ? null : isDark ? <Sun size={18} /> : <Moon size={18} />}
      </span>
    </button>
  );
}
