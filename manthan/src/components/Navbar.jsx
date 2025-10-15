import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

// ---------------- ToggleTheme Component ----------------
const ToggleTheme = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (savedTheme === "dark" || (!savedTheme && prefersDark)) {
      document.documentElement.classList.add("dark");
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove("dark");
      setIsDarkMode(false);
    }
  }, []);

  const toggleTheme = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 
                 transition duration-150 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      aria-label="Toggle theme"
    >
      {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};
// --------------------------------------------------------

// ---------------- Navbar Component ----------------------
export default function Navbar() {
  const location = useLocation();

  const linkClasses = (path) =>
    `hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition duration-150 ${
      location.pathname === path
        ? "text-indigo-600 dark:text-indigo-400"
        : "text-gray-700 dark:text-gray-300"
    }`;

  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-white dark:bg-gray-900 shadow-md sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
      <Link
        to="/"
        className="text-xl font-bold text-indigo-600 dark:text-indigo-400 tracking-wide"
      >
        मंथन (Manthan)
      </Link>

      <div className="flex gap-6 items-center">
        <Link to="/proposal" className={linkClasses("/proposal")}>
          Proposal
        </Link>
        <Link to="/stats" className={linkClasses("/stats")}>
          Stats
        </Link>
        <Link to="/about" className={linkClasses("/about")}>
          About
        </Link>
        <Link to="/connect" className={linkClasses("/connect")}>
          Connect
        </Link>
        <Link to="/login" className={linkClasses("/login")}>
          Login
        </Link>

        <ToggleTheme />
      </div>
    </nav>
  );
}
