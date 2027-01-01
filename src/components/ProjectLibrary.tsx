"use client";
import { useTamil } from "./useTamil";
import { tamilProject } from "@/data/tamil";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Github,
  Search,
  Bookmark,
  Check,
  Link2,
  X,
} from "lucide-react";

import { builds } from "@/data/builds";
import { collectionHash, aliases, legacyTitles } from "@/data/collection";
import SkillFilter from "./SkillFilter";
import { featuredSkills, skillIndex, toolsFor } from "@/data/skills";
import { projects } from "@/data/projects";
import { askAbout, demos } from "@/data/demos";
import { stories } from "@/data/stories";
const categories = [
  "All",
  "Education",
  "Mobile",
  "AI & data",
  "Web",
  "Security",
  "IoT",
];
function projectKey([repo, title]: string[]) {
  return repo || title.toLowerCase().replace(/ /g, "-");
}
function projectLink([repo, title, group]: string[]) {
  const story = stories.find((s) => s.repo === repo);
  if (story) return "/projects/" + story.slug;
  if (repo === "Career-And-Guidence-Apps") return "/projects/career-advisory";
  if (repo) return "https://github.com/nanthishvaran17/" + repo;
  return group === "IoT" ? "/credentials#robotics" : askAbout(title);
}

export default function ProjectLibrary() {
  const [ta, toggleTamil] = useTamil();
  const [skills, setSkills] = useState<string[]>([]);
  const [every, mode] = useState(false);
  const [category, select] = useState("All");
  const [query, search] = useState("");
  const [all, expand] = useState(false);
  const [saved, save] = useState<string[]>([]);
  const [only, limit] = useState(false);
  const [compare, showComparison] = useState(false);
  const [shared, setShared] = useState<string[]>([]);
  const [feedback, report] = useState("");
  const [manual, setManual] = useState("");
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const find = params.get("find") || "";
    const group = params.get("category") || "";
    const picked = featuredSkills.filter((v) =>
      params.getAll("skill").includes(v),
    );
    const keys = params.getAll("pick");
    const incoming = projects
      .filter((p) => keys.includes(projectKey(p)))
      .map((p) => p[1]);
    if (incoming.length) {
      setShared(incoming);
      showComparison(incoming.length > 1);
    } else {
      setSkills(picked);
      mode(params.get("match") === "all");
      search(find);
      if (categories.includes(group)) select(group);
    }
    if (find || group || incoming.length || picked.length) expand(true);
    try {
      const list = JSON.parse(
        localStorage.getItem("portfolio-favorites") || "[]",
      );
      if (Array.isArray(list))
        save(
          projects
            .map((p) => p[1])
            .filter(
              (title) =>
                list.includes(title) ||
                (!!legacyTitles[title] && list.includes(legacyTitles[title])),
            ),
        );
    } catch {
      setTemporary(true);
    }
  }, []);
  function toggle(title: string) {
    const next = saved.includes(title)
      ? saved.filter((t) => t !== title)
      : [...saved, title];
    save(next);
    report("");
    setManual("");
    if (!shared.length && next.length < 2) showComparison(false);
    try {
      localStorage.setItem("portfolio-favorites", JSON.stringify(next));
    } catch {
      setTemporary(true);
    }
  }
  const comparing = shared.length ? shared : saved;
  const terms = query.trim().toLowerCase().split(/\s+/);
  const matches = projects.filter(
    (p, i) =>
      (!skills.length ||
        (every
          ? skills.every((v) => skillIndex[i].includes(v))
          : skills.some((v) => skillIndex[i].includes(v)))) &&
      (!shared.length || shared.includes(p[1])) &&
      (!only || saved.includes(p[1])) &&
      (category === "All" || p[2] === category) &&
      terms.every((term) =>
        (
          aliases(p[1]) +
          " " +
          p.join(" ") +
          " " +
          tamilProject(p[1]) +
          " " +
          skillIndex[i].join(" ")
        )
          .toLowerCase()
          .includes(term),
      ),
  );
  function reset() {
    setSkills([]);
    mode(false);
    setShared([]);
    limit(false);
    select("All");
    search("");
    expand(false);
    showComparison(false);
    report("");
    setManual("");
    history.replaceState(history.state, "", location.pathname + "#library");
  }
  async function copyLink(shortlist: boolean) {
    const link = new URL("/projects#library", location.origin);
    if (shortlist) {
      for (const p of projects)
        if (comparing.includes(p[1]))
          link.searchParams.append("pick", projectKey(p));
    } else {
      skills.forEach((v) => link.searchParams.append("skill", v));
      if (skills.length && every) link.searchParams.set("match", "all");
      if (query.trim()) link.searchParams.set("find", query.trim());
      if (category !== "All") link.searchParams.set("category", category);
    }
    try {
      await navigator.clipboard.writeText(link.href);
      setManual("");
      report(shortlist ? "Shortlist link copied" : "Results link copied");
    } catch {
      setManual(link.href);
      report("Select and copy this link");
    }
  }
  useEffect(() => {
    setManual("");
    report("");
  }, [category, query, only, skills, every]);
  return (
    <div className="library" id="library">
      {shared.length > 0 && (
        <div className="sharedView">
          <strong>Shared shortlist · {shared.length}</strong>
          <button onClick={reset}>
            Browse all projects <X size={16} />
          </button>
        </div>
      )}
      <div className="catalogHead">
        <h3>{ta ? "திட்டத் தொகுப்பு" : "Project library"}</h3>
        <button className="langPick" onClick={toggleTamil}>
          {ta ? "English" : "தமிழ்"}
        </button>
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder={
              ta ? "திட்டம் அல்லது கருவி" : "Search projects or tools"
            }
            value={query}
            onChange={(e) => {
              search(e.target.value);
              expand(false);
            }}
          />
        </label>
      </div>
      {!shared.length && (
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={!only && category === c}
              onClick={() => {
                limit(false);
                select(c);
                expand(false);
              }}
            >
              {c}
            </button>
          ))}
          <button
            className="row"
            aria-pressed={only}
            onClick={() => {
              limit(!only);
              setSkills([]);
              mode(false);
              select("All");
              search("");
              expand(true);
            }}
          >
            <Bookmark size={15} /> Saved ({saved.length})
          </button>
        </div>
      )}
      {!shared.length && !only && (
        <SkillFilter
          ta={ta}
          chosen={skills}
          change={(v) => {
            setSkills(v);
            expand(true);
          }}
          every={every}
          mode={mode}
        />
      )}
      <div className="compareHead">
        <span>
          {shared.length
            ? "This selection is separate from your bookmarks."
            : saved.length === 0
              ? "Bookmark projects to compare their tools and purpose."
              : saved.length +
                (temporary
                  ? " saved for this visit"
                  : " saved in this browser")}
        </span>
        <div className="shareTools">
          {!shared.length &&
            !only &&
            (skills.length || query.trim() || category !== "All") && (
              <button onClick={reset}>Reset filters</button>
            )}
          {!shared.length && !only && matches.length > 0 && (
            <button onClick={() => copyLink(false)}>
              <Link2 size={16} /> Copy results link
            </button>
          )}
          {comparing.length > 0 && (
            <button onClick={() => copyLink(true)}>
              <Link2 size={16} /> Copy shortlist
            </button>
          )}
          {comparing.length >= 2 && (
            <button
              aria-expanded={compare}
              onClick={() => showComparison(!compare)}
            >
              {compare
                ? "Close comparison"
                : shared.length
                  ? "Compare projects"
                  : "Compare saved"}
            </button>
          )}
        </div>
      </div>
      <div role="status" className="shareFeedback">
        {feedback}
      </div>
      {manual && (
        <input
          className="manualLink"
          aria-label="Link to copy"
          value={manual}
          readOnly
          onFocus={(e) => e.target.select()}
        />
      )}
      {compare && (
        <div className="comparison">
          <table>
            <caption>
              {shared.length ? "Shared projects" : "Saved projects"}
            </caption>
            <thead>
              <tr>
                <th>Project</th>
                <th>Purpose</th>
                <th>Tools or focus</th>
              </tr>
            </thead>
            <tbody>
              {projects
                .filter((p) => comparing.includes(p[1]))
                .map(([repo, title, group, description, tools]) => (
                  <tr key={title}>
                    <th scope="row">
                      <a href={projectLink([repo, title, group])}>{title} ↗</a>
                    </th>
                    <td>
                      {ta ? tamilProject(title) || description : description}
                    </td>
                    <td>{toolsFor(repo, tools).join(" · ")}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
      <span className="matchTotal" aria-live="polite">
        {matches.length} {matches.length === 1 ? "project" : "projects"}{" "}
        {skills.length || query || only || category !== "All"
          ? "found"
          : "in the library"}
      </span>
      <div className="cards">
        {matches
          .slice(0, all ? matches.length : 6)
          .map(([repo, title, group, description, tools]) => (
            <article key={title}>
              <div className="cardCap">
                <a
                  className="viewCard"
                  href={collectionHash(title)}
                  aria-label={"Show " + title + " in collection"}
                  onClick={(e) => {
                    if (
                      location.hash === e.currentTarget.hash &&
                      !e.metaKey &&
                      !e.ctrlKey &&
                      !e.shiftKey
                    ) {
                      e.preventDefault();
                      document.getElementById("collection")?.scrollIntoView();
                    }
                  }}
                >
                  {group} <ArrowUpRight size={14} />
                </a>
                <button
                  aria-label={"Save " + title}
                  aria-pressed={saved.includes(title)}
                  onClick={() => toggle(title)}
                >
                  {saved.includes(title) ? (
                    <Check size={18} />
                  ) : (
                    <Bookmark size={18} />
                  )}
                </button>
              </div>
              <h3>
                <a href={projectLink([repo, title, group])}>{title}</a>
              </h3>
              {builds.some((b) => b[0] === repo) && (
                <a className="buildTag" href={"/releases#" + repo}>
                  {repo === "Career-And-Guidence-Apps"
                    ? "KalviNext"
                    : ta
                      ? "பதிப்பு"
                      : "Build"}{" "}
                  {builds.find((b) => b[0] === repo)?.[2]} ↗
                </a>
              )}
              <p>{ta ? tamilProject(title) || description : description}</p>
              <small>{toolsFor(repo, tools).join(" · ")}</small>
              <div className="row">
                {repo ? (
                  <a href={"https://github.com/nanthishvaran17/" + repo}>
                    <Github size={17} />
                    GitHub<span className="sr-only"> for {title}</span>
                    <ArrowUpRight />
                  </a>
                ) : group === "IoT" ? (
                  <a href="/credentials#robotics">
                    Workshop story <ArrowUpRight />
                  </a>
                ) : (
                  <a href={askAbout(title)}>
                    Ask me about it <ArrowUpRight />
                  </a>
                )}
                {demos
                  .filter((d) => d.repo === repo)
                  .map((d) => (
                    <a
                      className="launchDemo"
                      key={d.id}
                      aria-haspopup="dialog"
                      href={"#try-" + d.id}
                    >
                      Try demo ↗
                    </a>
                  ))}
                {repo && <a href={askAbout(title)}>Ask me</a>}
              </div>
            </article>
          ))}
      </div>
      {!matches.length && (
        <p>
          {only && !saved.length
            ? "Bookmark a project to save it here."
            : "No matching projects."}{" "}
          <button onClick={reset}>Clear filters</button>
        </p>
      )}
      {matches.length > 6 && (
        <button
          className="pill surface showAll"
          onClick={() => {
            if (all) document.getElementById("library")?.scrollIntoView();
            expand(!all);
          }}
        >
          {all
            ? "Show fewer projects"
            : "Show all " + matches.length + " projects"}
        </button>
      )}
    </div>
  );
}
