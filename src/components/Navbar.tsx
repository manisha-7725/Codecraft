"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" href="/" aria-label="CodeCraft home" onClick={closeMenu}>
          <img src="/logo-full.webp" alt="CodeCraft" />
        </Link>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "×" : "☰"}
        </button>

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
