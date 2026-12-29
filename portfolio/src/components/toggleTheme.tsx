"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

const ToggleTheme = () => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);
  // Same size as the button, so the header does not shift on load
  if (!mounted) return <span className="h-9 w-9" />;

  const isDark = resolvedTheme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full
                 text-[var(--text-secondary)] transition-colors
                 hover:bg-[var(--secondary)] hover:text-[var(--text)]"
    >
      {isDark ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
};

export default ToggleTheme;
