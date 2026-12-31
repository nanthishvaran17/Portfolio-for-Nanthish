"use client";
import { useState, useEffect } from "react";
import { featuredSkills } from "@/data/skills";
import { TerminalSquare } from "lucide-react";
import Showcase from "@/components/Showcase";
import Terminal from "@/components/ui/Terminal";
import CommandPalette from "@/components/ui/CommandPalette";
import MatrixRain from "@/components/ui/MatrixRain";
import { getAudioEnabled, setAudioEnabled } from "@/utils/audio";
const groups = {
  Programming: ["Python", "Java", "TypeScript", "JavaScript", "SQL", "Kotlin"],
  "Cyber security": [
    "Network security",
    "Linux",
    "Wireshark",
    "Burp Suite",
    "OWASP Top 10",
  ],
  "Web & mobile": [
    "React",
    "Next.js",
    "FastAPI",
    "Node.js",
    "Android",
    "Jetpack Compose",
  ],
  "AI & data": ["OpenCV", "scikit-learn", "OCR", "PostgreSQL", "SQLite"],
  Tools: ["Git", "GitHub Actions", "Docker", "Nginx", "Postman"],
};
export default function Studio() {
  useEffect(() => {
    const reveal = () => {
      const section = document.querySelector<HTMLDetailsElement>("#github");
      if (location.hash === "#github" && section) {
        section.open = true;
        section.scrollIntoView({ block: "start" });
      }
    };
    reveal();
    window.addEventListener("hashchange", reveal);
    return () => window.removeEventListener("hashchange", reveal);
  }, []);
  const [matrix, rain] = useState(false);
  const [terminal, show] = useState(false);
  return (
    <main className="home">
      <Showcase />
      <section className="wrap blockSection" id="skills">
        <span className="kicker">Technical experience</span>
        <h2>Skills & tools</h2>
        <a className="back" href="/credentials">
          View coursework and related work →
        </a>
        {Object.entries(groups).map(([label, items]) => (
          <div className="entry" key={label}>
            <strong>{label}</strong>
            <div className="stack">
              {items.map((item) =>
                featuredSkills.includes(item) ? (
                  <a
                    className="skillJump"
                    key={item}
                    href={
                      "/projects?skill=" + encodeURIComponent(item) + "#library"
                    }
                  >
                    {item} ↗
                  </a>
                ) : (
                  <span key={item}>{item}</span>
                ),
              )}
            </div>
          </div>
        ))}
        <div className="row utilities">
          <button onClick={() => show(!terminal)} aria-expanded={terminal}>
            <TerminalSquare size={18} /> {terminal ? "Close" : "Explore"}{" "}
            terminal
          </button>
          <CommandPalette
            onTriggerMatrix={() => rain(true)}
            onToggleSound={() => setAudioEnabled(!getAudioEnabled())}
          />
        </div>
        {terminal && <Terminal onTriggerMatrix={() => rain(true)} />}
      </section>
      <div className="wrap">
        <a className="back" href="/desk#github">
          Explore GitHub activity ↗
        </a>
      </div>
      <details className="wrap blockSection" id="github">
        <summary>GitHub &amp; coding profiles</summary>
        <a href="https://github.com/nanthishvaran17">All repositories →</a>
        <a href="https://leetcode.com/u/nanthishvaran_07/">LeetCode →</a>
        <a href="https://www.hackerrank.com/profile/nanthishvaran17">
          HackerRank →
        </a>
      </details>
      <MatrixRain isActive={matrix} onClose={() => rain(false)} />
    </main>
  );
}
