"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { NAV_LINKS } from "@/lib/constants";
import { Icon } from "@/components/ui/Icons";

function toggleTheme() {
  const root = document.documentElement;
  const theme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {
    // The toggle still works in browsers that block storage.
  }
}

export function Header() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          menu.current?.focus();
        }
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <nav className="wrap navbar" aria-label="Main">
        <Link href="/#top" className="mark" aria-label="np. Nalin Perera, home" onClick={close}>
          np<span>.</span>
        </Link>
        <button
          className="mobile-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          ref={menu}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} size={25} />
        </button>
        <div id="links" className="site-links" data-open={open}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </div>
        <div className="nav-tools">
          <button className="theme-toggle" type="button" onClick={toggleTheme}>
            <span className="for-day">
              <Icon name="moon" />
              <span className="sr-only">Use dark theme</span>
            </span>
            <span className="for-night">
              <Icon name="sun" />
              <span className="sr-only">Use light theme</span>
            </span>
          </button>
          <a href="#contact" className="pill outline-pill" onClick={close}>
            Get in touch <Icon name="upRight" size={16} />
          </a>
        </div>
      </nav>
    </header>
  );
}
