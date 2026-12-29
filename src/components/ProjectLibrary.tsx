"use client";
import { useState, useEffect } from "react";
import { ArrowUpRight, Github, Search, Bookmark, Check } from "lucide-react";

import { projects } from "@/data/projects";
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
export default function ProjectLibrary() {
  const [category, select] = useState("All");
  const [query, search] = useState("");
  const [all, expand] = useState(false);
  const [saved, save] = useState<string[]>([]);
  const [only, limit] = useState(false);
  const [compare, showComparison] = useState(false);
  useEffect(() => {
    const find = new URLSearchParams(location.search).get("find");
    if (find) {
      search(find);
      expand(true);
    }
    try {
      const list = JSON.parse(
        localStorage.getItem("portfolio-favorites") || "[]",
      );
      if (Array.isArray(list))
        save(projects.map((p) => p[1]).filter((title) => list.includes(title)));
    } catch {}
  }, []);
  function toggle(title: string) {
    const next = saved.includes(title)
      ? saved.filter((t) => t !== title)
      : [...saved, title];
    save(next);
    if (next.length < 2) showComparison(false);
    try {
      localStorage.setItem("portfolio-favorites", JSON.stringify(next));
    } catch {}
  }
  const matches = projects.filter(
    (p) =>
      (!only || saved.includes(p[1])) &&
      (category === "All" || p[2] === category) &&
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((term) => p.join(" ").toLowerCase().includes(term)),
  );
  return (
    <div className="library" id="library">
      <div className="catalogHead">
        <h3>Project library</h3>
        <label>
          <Search size={18} />
          <input
            type="search"
            aria-label="Search projects"
            placeholder="Search projects or tools"
            value={query}
            onChange={(e) => {
              search(e.target.value);
              expand(false);
            }}
          />
        </label>
      </div>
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
            select("All");
            search("");
            expand(true);
          }}
        >
          <Bookmark size={15} /> Saved ({saved.length})
        </button>
      </div>
      <div className="compareHead">
        <span>
          {saved.length === 0
            ? "Bookmark projects to compare their tools and purpose."
            : saved.length + " saved in this browser"}
        </span>
        {saved.length >= 2 && (
          <button
            aria-expanded={compare}
            onClick={() => showComparison(!compare)}
          >
            {compare ? "Close comparison" : "Compare saved"}
          </button>
        )}
      </div>
      {compare && (
        <div className="comparison">
          <table>
            <caption>Saved projects</caption>
            <thead>
              <tr>
                <th>Project</th>
                <th>Purpose</th>
                <th>Tools or focus</th>
              </tr>
            </thead>
            <tbody>
              {projects
                .filter((p) => saved.includes(p[1]))
                .map(([repo, title, group, description, tools]) => (
                  <tr key={title}>
                    <th scope="row">
                      <a
                        href={
                          repo
                            ? "https://github.com/nanthishvaran17/" + repo
                            : "/contact"
                        }
                      >
                        {title} ↗
                      </a>
                    </th>
                    <td>{description}</td>
                    <td>{tools}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}
      <span className="matchTotal" aria-live="polite">
        {matches.length} {matches.length === 1 ? "project" : "projects"}{" "}
        {query || only || category !== "All" ? "found" : "in the library"}
      </span>
      <div className="cards">
        {matches
          .slice(0, all ? matches.length : 6)
          .map(([repo, title, group, description, tools]) => (
            <article key={title}>
              <div className="cardCap">
                <strong>{group}</strong>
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
              <h3>{title}</h3>
              <p>{description}</p>
              <small>{tools}</small>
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
                  <a href="/contact">
                    Ask me about it <ArrowUpRight />
                  </a>
                )}
                {stories
                  .filter((s) => s.repo === repo)
                  .map((s) => (
                    <a key={repo} href={"/projects/" + s.slug}>
                      Case study →
                    </a>
                  ))}
                {repo === "Career-And-Guidence-Apps" && (
                  <a href="/projects/career-advisory">Case study →</a>
                )}
              </div>
            </article>
          ))}
      </div>
      {!matches.length && (
        <p>
          {only && !saved.length
            ? "Bookmark a project to save it here."
            : "No matching projects."}{" "}
          <button
            onClick={() => {
              limit(false);
              search("");
              select("All");
            }}
          >
            Clear filters
          </button>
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
