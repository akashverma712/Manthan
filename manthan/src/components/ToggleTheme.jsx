import { useEffect, useState } from "react";

export default function ToggleTheme() {
  const [dark, setDark] = useState(() => {
    // Load saved preference from localStorage
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="px-3 py-2 text-lg rounded-full border border-gray-400 dark:border-gray-600 transition-all duration-300 hover:scale-105 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      aria-label="Toggle Theme"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}
