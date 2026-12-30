"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  Search,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { milestones } from "@/data/milestones";
import { projects } from "@/data/projects";
import { stories } from "@/data/stories";
import { blogsData } from "@/data/portfolioData";

const nav = [
  ["Work", "/projects"],
  ["Lab", "/labs"],
  ["Journey", "/journey"],
  ["Awards", "/credentials"],
  ["Writing", "/blog"],
  ["Recruiters", "/profile"],
];
const results = [
  [
    "Postcards from Nanthish",
    "/#postcards",
    "Interactive",
    "Tamil home campus IEEE story",
  ],
  [
    "Project library",
    "/projects#library",
    "Explore",
    "search filter bookmark shortlist compare projects",
  ],
  ["Download résumé", "/resume.pdf", "PDF", "resume cv download"],
  ["My story", "/#ride", "Interactive", "train why i build Tamil journey"],
  ["Coding profiles", "/studio#github", "Links", "GitHub LeetCode HackerRank"],
  [
    "Interactive studio",
    "/studio",
    "Explore",
    "3D projects terminal skills apps",
  ],
  [
    "Engineering replay",
    "/systems",
    "Interactive",
    "system design architecture walkthrough data flow logic simulation",
  ],
  [
    "Inside my notebook",
    "/labs#thinking",
    "Interactive",
    "thinking decisions attendance privacy wages",
  ],
  ["Nanthish S", "/", "Home", "Cyber Security Nandha Engineering College"],
  ...nav.map(([title, url]) => [
    title,
    url,
    "Page",
    title === "Recruiters"
      ? "resume résumé cv interview internship pdf"
      : title === "Journey"
        ? "IEEE leadership NUX education Dharmapuri"
        : title === "Awards"
          ? "certifications IBM HarvardX NPTEL"
          : "",
  ]),
  ["Skills & tools", "/studio#skills", "Skills", "technical experience"],
  ...milestones.map((m) => [
    m.title,
    "/credentials#" + m.id,
    m.group,
    [m.issuer, m.kind, m.date, m.code, "achievement certificate"].join(" "),
  ]),
  ["Contact Nanthish", "/contact", "Contact", "email LinkedIn collaboration"],
  [
    "Career & Education Advisor",
    "/projects/career-advisory",
    "Case study",
    "Innovation Day first prize React Node.js SQLite scholarships",
  ],
  ...stories.map((s) => [
    s.name,
    "/projects/" + s.slug,
    "Case study",
    s.tools.join(" ") + " " + s.intro,
  ]),
  ...blogsData.map((p) => [
    p.title,
    "/blog/" + p.slug,
    "Article",
    p.tags.join(" "),
  ]),
  ...projects
    .filter(
      (p) =>
        p[0] !== "Career-And-Guidence-Apps" &&
        !stories.some((s) => s.repo === p[0]),
    )
    .map((p) => [
      p[1],
      "/projects?find=" + encodeURIComponent(p[1]) + "#library",
      "Project",
      p.join(" "),
    ]),
];
export default function Header() {
  const path = usePathname();
  const [open, menu] = useState(false);
  const [query, search] = useState("");
  const ref = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const normalized = query.toLowerCase().trim();
  const rank = (title: string) => {
    const name = title.toLowerCase();
    return !normalized || name === normalized
      ? 0
      : name.startsWith(normalized)
        ? 1
        : name.includes(normalized)
          ? 2
          : 3;
  };
  const matches = results
    .filter((row) =>
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((q) => row.join(" ").toLowerCase().includes(q)),
    )
    .sort((a, b) => rank(a[0]) - rank(b[0]));
  useEffect(() => {
    if (!open) return;
    const trigger = document.querySelector<HTMLButtonElement>(".mast .mobile");
    const nav = document.querySelector("#mainNav");
    function outside(event: Event) {
      if (
        event.target instanceof Node &&
        !nav?.contains(event.target) &&
        !trigger?.contains(event.target)
      )
        menu(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") trigger?.focus();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    nav?.querySelector("a")?.focus();
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  function close() {
    ref.current?.close();
    menu(false);
  }
  function show() {
    menu(false);
    search("");
    ref.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    close();
    function keyboard(e: KeyboardEvent) {
      if (document.querySelector("dialog[open]:not(.finder)")) return;
      if (e.key === "Escape") close();
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (ref.current?.open) close();
        else show();
      }
    }
    function update() {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.current?.style.setProperty(
        "--read",
        String(max > 0 ? Math.max(0, Math.min(scrollY / max, 1)) : 0),
      );
    }
    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener("keydown", keyboard);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", keyboard);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);
  function toggle() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-theme-v2", root.dataset.theme);
    } catch {}
  }
  return (
    <>
      <header className="mast">
        <div ref={bar} id="readingProgress" />
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="wrap row">
          <Link href="/" className="brand row" onClick={close}>
            <svg className="monogram" viewBox="0 0 42 42" aria-hidden="true">
              <path
                d="M5 33L12 8 28 33 36 8"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <circle cx="37" cy="33" r="3" fill="#12a584" />
            </svg>
            Nanthish S
          </Link>
          <nav id="mainNav" className={open ? "expanded" : ""}>
            {nav.map(([label, url]) => (
              <Link
                key={url}
                onClick={close}
                href={url}
                aria-current={
                  path === url || path.startsWith(url + "/")
                    ? "page"
                    : undefined
                }
              >
                {label}
              </Link>
            ))}
          </nav>
          <button
            className="lookup"
            onClick={show}
            title="Search (Ctrl or ⌘ K)"
            aria-label="Search portfolio"
          >
            <Search size={19} />
          </button>
          <button
            className="theme"
            aria-label="Switch light or dark mode"
            onClick={toggle}
          >
            <Moon size={19} />
            <Sun size={19} />
          </button>
          <Link href="/contact" className="pill small" onClick={close}>
            Contact <ArrowUpRight size={15} />
          </Link>
          <button
            aria-controls="mainNav"
            className="mobile"
            onClick={() => menu(!open)}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <dialog
        ref={ref}
        className="finder"
        aria-label="Search portfolio"
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        onKeyDown={(e) => {
          if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
          const items = [
            input.current,
            ...Array.from(ref.current!.querySelectorAll("a")),
          ];
          const index = items.findIndex((i) => i === document.activeElement);
          e.preventDefault();
          items[
            (index + items.length + (e.key === "ArrowDown" ? 1 : -1)) %
              items.length
          ]?.focus();
        }}
      >
        <div>
          <div className="row">
            <Search />
            <input
              ref={input}
              placeholder="Search projects, skills or pages"
              aria-label="Search projects, skills or pages"
              value={query}
              onChange={(e) => search(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") ref.current?.querySelector("a")?.click();
              }}
            />
            <button onClick={close} aria-label="Close search">
              <X />
            </button>
          </div>
          <div className="found" key={query}>
            <small aria-live="polite">{matches.length} results</small>
            {matches.map(([title, url, type]) => (
              <a
                key={url}
                href={url}
                download={type === "PDF" || undefined}
                onClick={close}
              >
                <span>{title}</span>
                <small>{type}</small>
                <ArrowRight size={16} />
              </a>
            ))}
            {!matches.length && <p>Try “Tamil”, “Python” or “IEEE”.</p>}
          </div>
        </div>
      </dialog>
    </>
  );
}
