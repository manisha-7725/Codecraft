"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const saved = localStorage.getItem("kodeqraft-theme");
    const isDark = saved === "dark";
    setDarkMode(isDark);
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, []);

  function toggleTheme() {
    const next = !darkMode;
    setDarkMode(next);
    const theme = next ? "dark" : "light";
    localStorage.setItem("kodeqraft-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link
          className="brand"
          href="/"
          aria-label="Kode Qraft home"
          onClick={closeMenu}
        >
          <img src="/kodeqraft-logo.jpg" alt="Kode Qraft" />
        </Link>

        <div className="nav-controls">
          <button
            className="theme-toggle"
            type="button"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            onClick={toggleTheme}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>

          <button
            className="menu-button"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>

        <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
          <Link
            href="/"
            className={pathname === "/" ? "active" : ""}
            onClick={closeMenu}
          >
            Home
          </Link>
          <Link
            href="/programs"
            className={pathname.startsWith("/programs") ? "active" : ""}
            onClick={closeMenu}
          >
            Programs
          </Link>
          <Link
            href="/how-it-works"
            className={pathname.startsWith("/how-it-works") ? "active" : ""}
            onClick={closeMenu}
          >
            How It Works
          </Link>
          <Link
            href="/about"
            className={pathname.startsWith("/about") ? "active" : ""}
            onClick={closeMenu}
          >
            About
          </Link>
          <Link
            href="/testimonials"
            className={pathname.startsWith("/testimonials") ? "active" : ""}
            onClick={closeMenu}
          >
            Testimonials
          </Link>
          <Link
            href="/contact"
            className={pathname.startsWith("/contact") ? "active" : ""}
            onClick={closeMenu}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
