"use client";
import { useTamil } from "./useTamil";
import { tamilProject } from "@/data/tamil";
import { useEffect, useRef, useState } from "react";
import {
  Search,
  ChevronDown,
  Check,
  X,
  LayoutGrid,
  Play,
  SlidersHorizontal,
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
import ReelArt from "./ReelArt";
import { toolsFor } from "@/data/skills";
import "./collection.css";
import { collectionHash, aliases, evidence } from "@/data/collection";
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
      tools: toolsFor(repo, tools).join(" · "),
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
const filters = [
  "All",
  "Demos",
  "Writing",
  ...Array.from(new Set(projects.map((p) => p[2]))),
];
const tamilFilters = [
  "அனைத்தும்",
  "செயல்விளக்கம்",
  "கட்டுரைகள்",
  "கல்வி",
  "கைப்பேசி",
  "AI & தரவு",
  "இணையம்",
  "பாதுகாப்பு",
  "IoT",
];
function matching(query: string, filter: string) {
  const words = query.trim().toLowerCase().split(/\s+/);
  return entries.flatMap((entry, n) => {
    const { group, title, body, tools, demo } = entry;
    if (filter !== "All" && !(filter === "Demos" ? demo : group === filter))
      return [];
    const text = [
      title,
      body,
      tools,
      group,
      tamilFilters[filters.indexOf(group)],
      aliases(title),
      tamilProject(title),
    ]
      .join(" ")
      .toLowerCase();
    return words.every((word) => text.includes(word)) ? [n] : [];
  });
}
export default function WorkReel() {
  const [ta, toggle] = useTamil();
  const [query, search] = useState("");
  const [filter, category] = useState("All");
  const [expanded, expand] = useState(false);
  const [more, showMore] = useState(false);
  const [index, set] = useState(0);
  const [notice, report] = useState("");
  const [manual, show] = useState("");
  const selection = useRef(0);
  const panel = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const touch = useRef<number[] | null>(null);
  const results = matching(query, filter);
  const pos = results.indexOf(index);
  const {
    title,
    body,
    tools,
    group,
    icon: Icon,
    href,
    action,
    demo,
  } = entries[index];
  const t = (english: string, tamil: string) => (ta ? tamil : english);
  function go(next: number) {
    if (next === undefined) return;
    selection.current = next;
    set(next);
    report("");
    show("");
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search + fragment(next),
    );
  }
  function step(delta: number) {
    if (results.length)
      go(results[(pos + delta + results.length) % results.length]);
  }
  function refine(q: string, f: string) {
    search(q);
    category(f);
    const hits = matching(q, f);
    if (hits.length && !hits.includes(index)) go(hits[0]);
    if (list.current) list.current.scrollTop = 0;
  }
  function choose(n: number) {
    go(n);
    if (launcher.current?.offsetWidth) {
      expand(false);
      launcher.current.focus({ preventScroll: true });
      panel.current?.scrollIntoView({ block: "start" });
    }
  }
  function closeIndex() {
    expand(false);
    launcher.current?.focus({ preventScroll: true });
  }
  useEffect(() => {
    const read = () => {
      const n = entries.findIndex((_, i) => fragment(i) === location.hash);
      if (n < 0) return;
      if (selection.current !== n) {
        search("");
        category("All");
      }
      selection.current = n;
      set(n);
      show("");
      report("");
      expand(false);
      panel.current?.scrollIntoView({ block: "start" });
    };
    read();
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  useEffect(() => {
    const el = list.current;
    const item = el?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!el || !item) return;
    const b = el.getBoundingClientRect(),
      r = item.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom)
      el.scrollTop += r.top - b.top - (b.height - r.height) / 2;
  }, [index, expanded, filter, query, more]);
  async function share() {
    const url = location.origin + "/projects" + fragment(index),
      address = location.href;
    try {
      await navigator.clipboard.writeText(url);
      if (location.href === address) report("Link copied");
    } catch {
      if (location.href === address) show(url);
    }
  }
  return (
    <section
      id="collection"
      className="workReel"
      aria-labelledby="collectionTitle"
      ref={panel}
      onKeyDown={(e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || e.nativeEvent.isComposing)
          return;
        if (e.key === "Escape" && expanded) {
          e.preventDefault();
          closeIndex();
          return;
        }
        if (e.target === field.current) {
          if (e.key === "Enter" && results.length) {
            e.preventDefault();
            choose(index);
            return;
          }
          if (e.key === "Escape") refine("", filter);
          if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
        }
        const row = (e.target as HTMLElement).closest(".indexRow");
        const vertical = !!row || e.target === field.current;
        if (
          ["ArrowLeft", "ArrowRight"].includes(e.key) ||
          (vertical && ["ArrowDown", "ArrowUp"].includes(e.key))
        ) {
          e.preventDefault();
          step(["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1);
          if (row)
            requestAnimationFrame(() =>
              list.current
                ?.querySelector<HTMLElement>('[aria-current="true"]')
                ?.focus({ preventScroll: true }),
            );
        }
      }}
    >
      <div className="reelHead">
        <div>
          <span className="kicker">
            {projects.length} {t("projects", "திட்டங்கள்")} · {blogsData.length}{" "}
            {t("articles", "கட்டுரைகள்")}
          </span>
          <h1 id="collectionTitle">
            {t("Project explorer", "திட்டத் தொகுப்பு")}
            <span>.</span>
          </h1>
        </div>
        <div className="workJumps">
          <a href="#demos">{t("4 live demos", "4 விளக்கங்கள்")} ↓</a>
          <a href="/releases">{t("Apps & releases", "செயலிகள்")} →</a>
          <a href="#library">{t("Compare projects", "ஒப்பிடுங்கள்")} ↓</a>
        </div>
      </div>
      <h2 className="sr-only">Project and article collection</h2>
      <div className="workFrame">
        <button
          className="indexToggle"
          ref={launcher}
          aria-expanded={expanded}
          aria-controls="workIndex"
          onClick={(event) => {
            expand(!expanded);
            if (!expanded && event.detail === 0)
              requestAnimationFrame(() =>
                field.current?.focus({ preventScroll: true }),
              );
          }}
        >
          <LayoutGrid size={18} />
          {expanded
            ? t("Close list", "மூடு")
            : t("Browse collection", "படைப்புகளைத் தேடுக")}
          <b>{results.length}</b>
          <ChevronDown size={18} />
        </button>
        <div className="workIndex" id="workIndex" data-open={expanded}>
          <div className="indexSearch">
            <Search size={18} />
            <input
              ref={field}
              type="text"
              placeholder={t("Search work or tools", "பெயர் அல்லது கருவி")}
              aria-label="Search collection"
              autoComplete="off"
              value={query}
              onChange={(e) => refine(e.target.value, filter)}
            />
            {query && (
              <button
                aria-label="Clear search"
                onClick={() => {
                  refine("", filter);
                  field.current?.focus();
                }}
              >
                <X size={17} />
              </button>
            )}
          </div>
          <div
            className="indexFilters"
            role="group"
            aria-label="Collection categories"
          >
            {filters.map(
              (f, i) =>
                (i < 3 || more || filter === f) && (
                  <button
                    key={f}
                    aria-pressed={f === filter}
                    onClick={() => refine(query, f)}
                  >
                    {ta ? tamilFilters[i] : f}
                  </button>
                ),
            )}
            <button
              aria-label="More categories"
              aria-expanded={more}
              onClick={() => showMore(!more)}
            >
              <SlidersHorizontal size={16} />
            </button>
          </div>
          <div className="indexInfo" role="status">
            {query || filter !== "All" ? (
              <>
                {results.length} {t("matches", "முடிவுகள்")}
                <button
                  onClick={() => {
                    refine("", "All");
                    showMore(false);
                  }}
                >
                  {t("Reset", "மீட்டமை")}
                </button>
              </>
            ) : (
              t(
                `${projects.length} projects · ${blogsData.length} articles`,
                `${projects.length} திட்டங்கள் · ${blogsData.length} கட்டுரைகள்`,
              )
            )}
          </div>
          <div className="indexScroll" ref={list}>
            {results.map((n) => {
              const item = entries[n],
                Glyph = item.icon;
              return (
                <button
                  key={item.title}
                  className="indexRow"
                  aria-current={n === index ? "true" : undefined}
                  data-tone={n % 5}
                  onClick={() => choose(n)}
                >
                  <span className="indexIcon">
                    <Glyph size={19} />
                  </span>
                  <span>
                    {item.title}
                    <small>
                      {ta
                        ? tamilFilters[filters.indexOf(item.group)]
                        : item.group}
                      {item.demo && (
                        <>
                          <i /> {t("Demo", "விளக்கம்")}
                        </>
                      )}
                    </small>
                  </span>
                  {n === index ? (
                    <Check size={16} />
                  ) : (
                    <em>{String(n + 1).padStart(2, "0")}</em>
                  )}
                </button>
              );
            })}
            {!results.length && (
              <p>
                {t(
                  "No matches. Try another tool or clear the filters.",
                  "பொருத்தம் இல்லை. வேறு கருவியைத் தேடுங்கள்.",
                )}
              </p>
            )}
          </div>
        </div>
        {results.length ? (
          <div className="workFeature">
            <div
              className="reelStage"
              data-tone={index % 5}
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
                  step(d < 0 ? 1 : -1);
              }}
            >
              <div
                className="reelPrint"
                key={"art" + index}
                onPointerMove={(e) => {
                  if (
                    e.pointerType !== "mouse" ||
                    matchMedia("(prefers-reduced-motion: reduce)").matches ||
                    document.documentElement.dataset.lite === "1"
                  )
                    return;
                  const el = e.currentTarget,
                    b = el.getBoundingClientRect();
                  el.style.setProperty(
                    "--yaw",
                    ((e.clientX - b.left) / b.width - 0.5) * 16 + "deg",
                  );
                  el.style.setProperty(
                    "--pitch",
                    (0.5 - (e.clientY - b.top) / b.height) * 10 + "deg",
                  );
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.removeProperty("--pitch");
                  e.currentTarget.style.removeProperty("--yaw");
                }}
              >
                <ReelArt ta={ta} index={index} Icon={Icon} group={group} />
              </div>
              <div className="reelControls">
                <button
                  aria-label="Previous item"
                  disabled={results.length < 2}
                  onClick={() => step(-1)}
                >
                  <ArrowLeft size={19} />
                </button>
                <small>
                  {String(pos + 1).padStart(2, "0")} /{" "}
                  {String(results.length).padStart(2, "0")}
                </small>
                <div className="reelTrack">
                  <i
                    style={{ width: ((pos + 1) / results.length) * 100 + "%" }}
                  />
                </div>
                <button
                  aria-label="Next item"
                  disabled={results.length < 2}
                  onClick={() => step(1)}
                >
                  <ArrowRight size={19} />
                </button>
              </div>
              <div className="reelCopy" key={index}>
                <div aria-live="polite" aria-atomic="true">
                  <small>
                    {ta ? tamilFilters[filters.indexOf(group)] : group}
                    {index < projects.length ? " · " + evidence(title, ta) : ""}
                    {aliases(title) ? " · " + aliases(title) : ""}
                  </small>
                  <h3>{title}</h3>
                </div>
                <p lang={ta && tamilProject(title) ? "ta" : "en"}>
                  {ta ? tamilProject(title) || body : body}
                </p>
                <div className="workTags">
                  {tools.split(" · ").map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </div>
                <div className="reelLinks">
                  {demo && (
                    <a href={"#try-" + demo} aria-haspopup="dialog">
                      <Play size={14} fill="currentColor" />
                      {t("Try demo", "முயலுங்கள்")}
                    </a>
                  )}
                  <a href={href}>
                    {action}
                    <ArrowUpRight size={16} />
                  </a>
                  <button onClick={share}>
                    <Link2 size={16} />
                    {notice || t("Copy link", "இணைப்பு")}
                  </button>
                  {tamilProject(title) && (
                    <button className="langPick" onClick={toggle}>
                      {ta ? "English" : "தமிழ்"}
                    </button>
                  )}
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
          </div>
        ) : (
          <div className="noWork">
            <Search size={34} />
            <strong>{t("No results", "முடிவுகள் இல்லை")}</strong>
            <button onClick={() => refine("", "All")}>
              {t("Show the full collection", "அனைத்தையும் காட்டு")}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
