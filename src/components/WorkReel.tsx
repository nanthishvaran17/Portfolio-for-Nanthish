"use client";
import { useTamil } from "./useTamil";
import { tamilProject } from "@/data/tamil";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Link2,
  Activity,
  ShieldCheck,
  Wallet,
  Files,
  Compass,
  Languages,
  Sheet,
  Eye,
  GraduationCap,
  Cloud,
  Leaf,
  ListChecks,
  Flag,
  BarChart3,
  Sun,
  Satellite,
  Globe,
  Clipboard,
  Mountain,
  Radio,
  Car,
  Recycle,
  BookOpen,
} from "lucide-react";
import { collectionHash } from "@/data/collection";
import { projects } from "@/data/projects";
import { blogsData } from "@/data/portfolioData";
import { askAbout, demos } from "@/data/demos";

const symbols = [
  Activity,
  ShieldCheck,
  Wallet,
  Files,
  Compass,
  Languages,
  Sheet,
  Eye,
  GraduationCap,
  Cloud,
  Leaf,
  ListChecks,
  Flag,
  BarChart3,
  Sun,
  Satellite,
  Globe,
  Clipboard,
  Mountain,
  Radio,
  Car,
  Recycle,
];
const entries = [
  ...projects.map(([repo, title, group, body, tools], i) => {
    const demo = demos.find((d) => d.repo === repo);
    return {
      title,
      group,
      body,
      tools,
      icon: symbols[i] || BookOpen,
      href: demo
        ? "/projects/" + demo.slug
        : repo
          ? "https://github.com/nanthishvaran17/" + repo
          : group === "IoT"
            ? "/credentials#robotics"
            : askAbout(title),
      action: demo
        ? "Case study"
        : repo
          ? "View on GitHub"
          : group === "IoT"
            ? "Workshop story"
            : "Ask about this idea",
      demo: demo?.id,
    };
  }),
  ...blogsData.map((post) => ({
    title: post.title,
    group: "Writing",
    body: post.summary,
    tools: post.tags.join(" · "),
    icon: BookOpen,
    href: "/blog/" + post.slug,
    action: "Read article",
    demo: undefined,
  })),
];
const fragment = (n: number) => collectionHash(entries[n].title);
export default function WorkReel() {
  const [ta, toggle] = useTamil();
  const [index, set] = useState(0);
  const [reverse, turn] = useState(false);
  const [notice, report] = useState("");
  const [manual, show] = useState("");
  const touch = useRef<number[] | null>(null);
  const panel = useRef<HTMLElement>(null);
  const {
    title,
    body,
    group,
    tools,
    icon: Icon,
    href,
    action,
    demo,
  } = entries[index];
  useEffect(() => {
    function read() {
      const i = entries.findIndex((_, n) => fragment(n) === location.hash);
      if (i >= 0) {
        set(i);
        report("");
        show("");
        panel.current?.scrollIntoView({ block: "start" });
      }
    }
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  function go(n: number) {
    turn(n < index);
    const next = (n + entries.length) % entries.length;
    set(next);
    report("");
    show("");
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search + fragment(next),
    );
  }
  async function share() {
    const address = location.href;
    const url = location.origin + "/projects" + fragment(index);
    try {
      await navigator.clipboard.writeText(url);
      if (location.href === address) report("Link copied");
    } catch {
      if (location.href === address) show(url);
    }
  }
  return (
    <section
      className="workReel"
      id="collection"
      aria-labelledby="collectionTitle"
      ref={panel}
      onKeyDown={(e) => {
        if (
          e.altKey ||
          e.ctrlKey ||
          e.metaKey ||
          (e.target as Element).matches("input,select")
        )
          return;
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          go(index + (e.key === "ArrowLeft" ? -1 : 1));
        }
      }}
    >
      <div className="reelHead">
        <div>
          <small>My collection</small>
          <h2 id="collectionTitle">
            {projects.length} projects &amp; {blogsData.length} articles
          </h2>
        </div>
        <a href="#library">Search projects ↓</a>
      </div>
      <div className="reelControls">
        <button aria-label="Previous item" onClick={() => go(index - 1)}>
          <ArrowLeft size={20} />
        </button>
        <select
          aria-label="Jump to a project or article"
          value={index}
          onChange={(e) => go(Number(e.target.value))}
        >
          {entries.map((d, n) => (
            <option value={n} key={d.title}>
              {String(n + 1).padStart(2, "0")} · {d.title}
            </option>
          ))}
        </select>
        <button aria-label="Next item" onClick={() => go(index + 1)}>
          <ArrowRight size={20} />
        </button>
      </div>
      <div className="reelTrack" aria-hidden="true">
        <i style={{ width: (100 * (index + 1)) / entries.length + "%" }} />
      </div>
      <div
        className="reelStage"
        data-reverse={reverse}
        data-palette={index % 5}
        onTouchStart={(e) => {
          touch.current =
            e.touches.length === 1
              ? [e.touches[0].clientX, e.touches[0].clientY]
              : null;
        }}
        onTouchCancel={() => (touch.current = null)}
        onTouchEnd={(e) => {
          if (!touch.current) return;
          const [x, y] = touch.current;
          touch.current = null;
          const d = e.changedTouches[0].clientX - x;
          if (
            Math.abs(d) > 50 &&
            Math.abs(d) > Math.abs(e.changedTouches[0].clientY - y) * 1.6
          )
            go(index + (d < 0 ? 1 : -1));
        }}
      >
        <div
          key={"print" + index}
          className="reelPrint"
          aria-hidden="true"
          onPointerMove={(e) => {
            if (
              e.pointerType !== "mouse" ||
              matchMedia("(prefers-reduced-motion: reduce)").matches
            )
              return;
            const el = e.currentTarget,
              b = el.getBoundingClientRect();
            el.style.setProperty(
              "--yaw",
              ((e.clientX - b.left) / b.width - 0.5) * 24 + "deg",
            );
            el.style.setProperty(
              "--pitch",
              (0.5 - (e.clientY - b.top) / b.height) * 18 + "deg",
            );
          }}
          onPointerLeave={(e) => {
            e.currentTarget.style.removeProperty("--yaw");
            e.currentTarget.style.removeProperty("--pitch");
          }}
        >
          <svg viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
            {Array.from({ length: 17 }, (_, i) => (
              <path
                key={i}
                d={`M-20 ${92 + i * 13} Q85 ${190 - i * 6} 210 ${98 + i * 11} T430 ${90 + i * 10}`}
                fill="none"
                stroke="currentColor"
                strokeOpacity=".28"
              />
            ))}
          </svg>
          <div className="reelStack">
            <div>
              <span>N. / {String(index + 1).padStart(2, "0")}</span>
              <Icon strokeWidth={1.45} />
              <b>{group}</b>
            </div>
          </div>
        </div>
        <div className="reelCopy" key={index}>
          <div aria-live="polite" aria-atomic="true">
            <small>
              {index + 1} / {entries.length} · {group}
            </small>
            <h3>{title}</h3>
          </div>
          <p>{ta ? tamilProject(title) || body : body}</p>
          {tamilProject(title) && (
            <button className="langPick" onClick={toggle}>
              {ta ? "English" : "தமிழ்"}
            </button>
          )}
          <strong>{tools}</strong>
          <div className="reelLinks">
            {demo && (
              <a href={"#try-" + demo} aria-haspopup="dialog">
                Try demo
              </a>
            )}
            <a href={href}>
              {action} <ArrowUpRight size={16} />
            </a>
            <button onClick={share}>
              <Link2 size={16} /> {notice || "Copy link"}
            </button>
          </div>
          {manual && (
            <input
              aria-label="Item link"
              readOnly
              value={manual}
              onFocus={(e) => e.target.select()}
            />
          )}
        </div>
      </div>
    </section>
  );
}
