"use client";
import { useState, useEffect } from "react";
import { ArrowUpRight, Github, Search, Bookmark, Check } from "lucide-react";

const projects = [
  [
    "cybertrack-nexus",
    "CyberTrack Nexus",
    "Education",
    "Faculty review student progress across four learning platforms, filter by mentor and check certificates.",
    "Android · React · FastAPI",
  ],
  [
    "Mestri-Ledger",
    "Mestri Ledger",
    "Mobile",
    "A Tamil-first ledger for construction crews. A foreman can record a shift, deduct an advance and hear the remaining balance in Tamil.",
    "Android · Tamil voice tools",
  ],
  [
    "DocuMind-AI",
    "DocuMind AI",
    "AI & data",
    "A document workspace for extracting tables, searching scanned pages and editing PDFs while keeping the original file.",
    "Next.js · Python · OCR",
  ],
  [
    "Career-And-Guidence-Apps",
    "Career & Education Advisor",
    "Education",
    "Students explore careers, assess their skills and find scholarships. Our project won first prize in AI for Education at Innovation Day 2026.",
    "React · Node.js · SQLite",
  ],
  [
    "namma-seva-agent",
    "Namma Seva Agent",
    "AI & data",
    "Guides people through Tamil Nadu government services in Tamil, Tanglish and English.",
    "Multilingual assistance",
  ],
  [
    "Smart-Excel-Automation",
    "Smart Excel Scan",
    "Mobile",
    "Turns photographed tables, bills and forms into rows for Excel or Google Sheets.",
    "OCR · Spreadsheets",
  ],
  [
    "Vision_ai",
    "VisionNext AI",
    "AI & data",
    "A team project that checks detected objects in an image before answering a question about it.",
    "OpenCV · PyTorch",
  ],
  [
    "Result-Analysis",
    "Exam Result Analysis",
    "Education",
    "Processes examination PDFs and organises college results into multi-sheet Excel reports.",
    "Python · FastAPI · React",
  ],
  [
    "shard-drive",
    "DrivePool",
    "Mobile",
    "Brings files from multiple Google Drive accounts into a single Android file browser.",
    "Kotlin · Jetpack Compose",
  ],
  [
    "One-Touch-Smart-Farming",
    "Farm Saathi",
    "Web",
    "An irrigation dashboard with multilingual voice commands and readings from the field.",
    "Voice controls · Telemetry",
  ],
  [
    "pilot-ai",
    "Pilot AI",
    "AI & data",
    "Turns rough software ideas into requirements and project plans that a team can review.",
    "FastAPI · React",
  ],
  [
    "CTF-PRO",
    "CTF-PRO",
    "Security",
    "Organises evidence and findings for capture-the-flag exercises.",
    "Cyber security · CTF",
  ],
  [
    "Aiml_Project",
    "ML Model Comparison",
    "AI & data",
    "Compares classifiers and visualises which features influence predictions.",
    "Python · scikit-learn",
  ],
  [
    "Solar-Management-webs",
    "Solar Management",
    "Web",
    "A web interface prototype for managing solar projects.",
    "UI prototype",
  ],
  [
    "Ai-satellite",
    "Satellite Intelligence",
    "AI & data",
    "A project concept for classifying land and tracking environmental changes from satellite images.",
    "Project design",
  ],
  [
    "Evs-Carrer-Guidance",
    "EcoSphere",
    "Education",
    "An interface concept for environmental education and career exploration.",
    "Learning platform concept",
  ],
  [
    "SmartCopyPaste-Pro",
    "SmartCopyPaste Pro",
    "Web",
    "A developer tool project for formatting code across different editors.",
    "Editor integration",
  ],
  [
    "Portfolio-for-Nanthish",
    "Personal portfolio",
    "Web",
    "This site brings together my applications, technical writing and an interactive contest dashboard.",
    "Next.js · TypeScript",
  ],
  [
    "",
    "Smart E-Waste Exchange",
    "Web",
    "A team concept for listing unused electronics and connecting owners with people who can reuse or recycle them.",
    "Sustainability · Product design",
  ],
];
const categories = [
  "All",
  "Education",
  "Mobile",
  "AI & data",
  "Web",
  "Security",
];
export default function ProjectLibrary() {
  const [category, select] = useState("All");
  const [query, search] = useState("");
  const [all, expand] = useState(false);
  const [saved, save] = useState<string[]>([]);
  const [only, limit] = useState(false);
  const [compare, showComparison] = useState(false);
  useEffect(() => {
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
      p.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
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
                            : "#contact"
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
      <span className="sr-only" aria-live="polite">
        {matches.length} matching projects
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
                ) : (
                  <a href="#contact">
                    Ask me about it <ArrowUpRight />
                  </a>
                )}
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
