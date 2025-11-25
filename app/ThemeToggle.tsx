"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  // STYLE TANPA TAILWIND
  const btn: React.CSSProperties = {
    padding: "8px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    border: "1px solid gray",
    background: theme === "dark" ? "#333" : "#fff",
    color: theme === "dark" ? "#fff" : "#000",
    transition: "0.2s",
    marginBottom: "10px",
  };

  return (
    <button style={btn} onClick={toggleTheme}>
      {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}
