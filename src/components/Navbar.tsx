"use client";
import { useState, useEffect } from "react";
import { Moon, Sun, Menu, X, ArrowUpRight } from "lucide-react";
export default function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll("main.home > section[id]"),
    );
    function update() {
      const range = document.documentElement.scrollHeight - innerHeight;
      document
        .getElementById("readingProgress")
        ?.style.setProperty(
          "--read",
          String(range > 0 ? Math.min(1, Math.max(0, scrollY / range)) : 0),
        );
      const visible = sections.filter(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.35,
      );
      setCurrent(
        location.pathname.startsWith("/blog")
          ? "writing"
          : location.pathname.startsWith("/projects")
            ? "projects"
            : visible[visible.length - 1]?.id || "",
      );
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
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
      localStorage.setItem("portfolio-theme-v2", root.dataset.theme);
    } catch {}
  }
  return (
    <header className="mast">
      <div aria-hidden="true" id="readingProgress" />
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="wrap row">
        <a className="brand row" href="/" onClick={() => setOpen(false)}>
          <b>N</b> Nanthish S
        </a>
        <nav className={open ? "expanded" : ""} onClick={() => setOpen(false)}>
          <a
            aria-current={current === "projects" ? "location" : undefined}
            href="/#projects"
          >
            Projects
          </a>
          <a
            aria-current={current === "about" ? "location" : undefined}
            href="/#about"
          >
            About
          </a>
          <a
            aria-current={current === "skills" ? "location" : undefined}
            href="/#skills"
          >
            Skills
          </a>
          <a
            aria-current={current === "writing" ? "location" : undefined}
            href="/blog"
          >
            Writing
          </a>
          <a href="/profile">Recruiters</a>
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
