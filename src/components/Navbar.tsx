"use client";
import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme =
      getComputedStyle(root).colorScheme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("appearance", root.dataset.theme);
    } catch {}
  }
  return (
    <header className="mast">
      <div className="wrap row">
        <a className="brand row" href="/" onClick={() => setOpen(false)}>
          <b>N</b> Nanthish S
        </a>
        <nav className={open ? "expanded" : ""} onClick={() => setOpen(false)}>
          <a href="/#projects">Projects</a>
          <a href="/#about">About</a>
          <a href="/#skills">Skills</a>
          <a href="/blog">Writing</a>
        </nav>
        <button
          onClick={toggle}
          className="theme"
          aria-label="Switch light or dark mode"
        >
          <Moon size={19} />
          <Sun size={19} />
        </button>
        <a
          className="pill small"
          href="/#contact"
          onClick={() => setOpen(false)}
        >
          Contact <ArrowUpRight size={16} />
        </a>
        <button
          className="mobile"
          aria-expanded={open}
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
