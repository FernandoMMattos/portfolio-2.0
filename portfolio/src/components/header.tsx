"use client";

import Link from "next/link";
import ToggleTheme from "./toggleTheme";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-me", label: "About" },
  { href: "/projects", label: "Projects" },
];

const Header = () => {
  const pathname = usePathname();
  return (
    <header className="desktop-only sticky top-0 z-50 border-b border-[var(--secondary)] bg-[var(--bg)]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-semibold tracking-tight text-[var(--text)]"
        >
          Fernando Mattos
        </Link>
        <nav className="flex items-center gap-8 text-sm">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={`transition-colors hover:text-[var(--text)] ${
                pathname === href ||
                (href !== "/" && pathname.startsWith(`${href}/`))
                  ? "font-medium text-[var(--text)]"
                  : "text-[var(--text-secondary)]"
              }`}
            >
              {label}
            </Link>
          ))}
          <ToggleTheme />
        </nav>
      </div>
    </header>
  );
};

export default Header;
