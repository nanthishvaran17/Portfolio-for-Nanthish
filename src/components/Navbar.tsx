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
  Download,
  ArrowRight,
} from "lucide-react";
import { destinations, currentSection } from "@/data/navigation";
import { milestones } from "@/data/milestones";
import { tamilProject } from "@/data/tamil";
import { aliases } from "@/data/collection";
import { projects } from "@/data/projects";
import { stories } from "@/data/stories";
import { blogsData } from "@/data/portfolioData";

const nav = destinations.filter((d) =>
  ["Work", "Lab", "Journey", "Awards", "Writing", "Recruiters"].includes(
    d.label,
  ),
);
const results = [
  [
    "Security decisions",
    "/security",
    "Engineering",
    "privacy trust permissions access பாதுகாப்பு",
  ],
  [
    "Apps & releases",
    "/releases",
    "Downloads",
    "Android APK KalviNext versions apps updates",
  ],
  ["Engineering notes", "/blog", "Writing", "rss subscribe"],
  [
    "Match project skills",
    "/projects?skills=open#library",
    "Explore",
    "technology stack tools திறன் திட்டங்கள்",
  ],
  [
    "Download recruiter kit",
    "/nanthish-kit.pdf",
    "PDF",
    "resume achievements சுயவிவரம்",
  ],
  ["Credential wall", "/desk#awards", "Explore", "certificates சான்றிதழ்கள்"],
  [
    "Interactive desk",
    "/desk",
    "Explore",
    "workspace 3D architecture sound low power language மேசை",
  ],
  ["Ask Nanthish", "/desk#ask", "Explore", "questions answers"],
  [
    "GitHub activity",
    "/desk#github",
    "Explore",
    "repositories languages pushes",
  ],
  ["Milestone passport", "/desk#passport", "Explore", "stamps"],
  ["Recruiter kit", "/desk#kit", "Recruiters", "download PDF"],
  [
    "30-second brief",
    "/profile#impact",
    "Recruiters",
    "role security mobile full-stack",
  ],
  [
    "Project and article collection",
    "/projects#collection",
    "Interactive",
    "switch swipe explore all work",
  ],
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
    "search filter bookmark shortlist compare projects திட்டங்கள் சேமிப்பு",
  ],
  ["Download Resume", "/resume.pdf", "PDF", "resume résumé cv download"],
  [
    "My story",
    "/#ride",
    "Interactive",
    "train why i build Tamil journey பயணம் ரயில்",
  ],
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
  [
    "Four project demos",
    "/projects#demos",
    "Interactive",
    "try samples interactive projects apps previews",
  ],
  ...nav.map(({ label: title, href: url }) => [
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
  [
    "Contact Nanthish",
    "/contact",
    "Contact",
    "email LinkedIn collaboration தொடர்பு",
  ],
  [
    "Career & Education Advisor",
    "/projects/career-advisory",
    "Case study",
    "KalviNext Innovation Day first prize React Node.js SQLite scholarships " +
      tamilProject("Career & Education Advisor"),
  ],
  ...stories.map((s) => [
    s.name,
    "/projects/" + s.slug,
    "Case study",
    aliases(s.name) +
      " " +
      s.tools.join(" ") +
      " " +
      s.intro +
      " " +
      tamilProject(s.name),
  ]),
  ...blogsData.map((p) => [
    p.title,
    "/blog/" + p.slug,
    "Article",
    p.tags.join(" "),
  ]),
  ["Security decisions", "/security", "Lab", "data integrity privacy"],
  ["Apps & releases", "/releases", "Work", "apk versions downloads"],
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
      aliases(p[1]) + " " + p.join(" ") + " " + tamilProject(p[1]),
    ]),
];
export default function Header() {
  const path = usePathname();
  const [ready, setReady] = useState(false);
  const [open, menu] = useState(false);
  const drawer = useRef<HTMLDialogElement>(null);
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setReady(true);
    setDark(document.documentElement.dataset.theme === "dark");
    const wide = matchMedia("(min-width: 961px)");
    const reset = () => {
      if (wide.matches) drawer.current?.close();
    };
    wide.addEventListener("change", reset);
    return () => wide.removeEventListener("change", reset);
  }, []);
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
  function close() {
    ref.current?.close();
    drawer.current?.close();
  }
  function show() {
    drawer.current?.close();
    search("");
    ref.current?.showModal();
    input.current?.focus();
  }
  useEffect(() => {
    close();
    function keyboard(e: KeyboardEvent) {
      if (
        document.querySelector(
          "dialog[open]:not(.finder), .studioCommands[open]",
        )
      )
        return;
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
    setDark(root.dataset.theme === "dark");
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
          <nav className="desktopLinks" aria-label="Main">
            {nav.map(({ label, href: url }) => (
              <Link
                key={url}
                onClick={close}
                href={url}
                aria-current={currentSection(path, url)}
              >
                {label}
              </Link>
            ))}
          </nav>
          <button
            className="lookup"
            disabled={!ready}
            onClick={show}
            title="Search (Ctrl or ⌘ K)"
            aria-label="Search portfolio"
          >
            <Search size={19} />
          </button>
          <button
            className="theme"
            disabled={!ready}
            aria-label="Dark mode"
            aria-pressed={dark}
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
            disabled={!ready}
            className="mobile"
            aria-haspopup="dialog"
            onClick={() => {
              drawer.current?.showModal();
              menu(true);
            }}
            aria-expanded={open}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <dialog
        id="mainNav"
        ref={drawer}
        aria-label="Site menu"
        className="siteDrawer"
        onClose={() => menu(false)}
        onClick={(e) => {
          if (e.target === drawer.current) close();
        }}
      >
        <div>
          <div className="drawerHeading">
            <strong>Explore</strong>
            <button aria-label="Close menu" onClick={close}>
              <X size={22} />
            </button>
          </div>
          <nav aria-label="All pages">
            {destinations.map(({ label, href, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                aria-current={currentSection(path, href)}
              >
                <Icon size={19} />
                {label}
                <ArrowRight size={16} />
              </Link>
            ))}
          </nav>
          <div className="morePaths">
            <a
              href="/security"
              aria-current={currentSection(path, "/security")}
              onClick={close}
            >
              Security decisions <ArrowRight size={16} />
            </a>
            <a
              href="/releases"
              aria-current={currentSection(path, "/releases")}
              onClick={close}
            >
              Apps &amp; releases <ArrowRight size={16} />
            </a>
          </div>
          <a className="drawerCV" href="/desk" onClick={close}>
            Interactive desk <ArrowRight size={17} />
          </a>
          <a className="drawerCV" href="/resume.pdf" download onClick={close}>
            Download Resume <Download size={17} aria-hidden="true" />
          </a>
        </div>
      </dialog>
      <nav className="quickNav" aria-label="Quick access">
        {destinations.slice(0, 5).map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            aria-current={currentSection(path, href)}
            onClick={(e) => {
              if (
                location.pathname === href &&
                !e.ctrlKey &&
                !e.metaKey &&
                !e.shiftKey &&
                !location.search &&
                !location.hash
              ) {
                e.preventDefault();
                window.scrollTo({ top: 0 });
              }
            }}
          >
            <Icon size={20} aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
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
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  ref.current?.querySelector("a")?.click();
                }
              }}
            />
            <button onClick={close} aria-label="Close search">
              <X />
            </button>
          </div>
          <div className="found" key={query}>
            <small aria-live="polite">
              {matches.length} {matches.length === 1 ? "result" : "results"}
            </small>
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
