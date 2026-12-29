"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, User, FolderKanban, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/about-me", label: "About", icon: User },
  { href: "/projects", label: "Projects", icon: FolderKanban },
];

const MobileNav = () => {
  const pathname = usePathname();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = resolvedTheme === "dark";

  return (
    <nav
      className="mobile-nav border-t border-[var(--secondary)] bg-[var(--bg)] px-2 pt-2 pb-5"
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-around",
      }}
    >
      {navLinks.map(({ href, label, icon: Icon }) => {
        const active =
          pathname === href ||
          (href !== "/" && pathname.startsWith(`${href}/`));
        return (
          <Link
            key={href}
            href={href}
            className={`flex flex-col items-center gap-1 text-xs px-3 py-1 rounded-lg transition-colors ${
              active ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"
            }`}
          >
            <Icon size={22} strokeWidth={active ? 2.5 : 1.5} />
            <span>{label}</span>
          </Link>
        );
      })}
      {mounted && (
        <button
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          className="flex flex-col items-center gap-1 text-xs px-3 py-1 rounded-lg text-[var(--text-secondary)] cursor-pointer"
        >
          {isDark ? (
            <Moon size={22} strokeWidth={1.5} />
          ) : (
            <Sun size={22} strokeWidth={1.5} />
          )}
        </button>
      )}
    </nav>
  );
};

export default MobileNav;
