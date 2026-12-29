"use client";
import { Highlights } from "@/components/Honors";
import { useEffect, useState } from "react";
import {
  Award,
  Users,
  Layers,
  GraduationCap,
  BookOpen,
  TerminalSquare,
} from "lucide-react";
import ProjectLab from "@/components/ProjectLab";
import Decisions from "@/components/Decisions";
import Showcase from "@/components/Showcase";
import ProjectLibrary from "@/components/ProjectLibrary";
import Contact from "@/components/sections/Contact";
import Terminal from "@/components/ui/Terminal";
import CommandPalette from "@/components/ui/CommandPalette";
import MatrixRain from "@/components/ui/MatrixRain";
import ChatBotWidget from "@/components/ui/ChatBotWidget";
import { getAudioEnabled, setAudioEnabled } from "@/utils/audio";
import { projects } from "@/data/projects";
import { blogsData } from "@/data/portfolioData";

const github = "https://github.com/nanthishvaran17";

const experience = [
  [
    "2024 – 2028",
    "Nandha Engineering College",
    "Third-year B.E. Computer Science and Engineering student specialising in Cyber Security in Erode, Tamil Nadu.",
  ],
  [
    "2026",
    "Innovation Day · First prize",
    "Our Career & Education Advisor won the AI for Education category. We connected career suggestions with aptitude tests and scholarship searches.",
  ],
  [
    "2026",
    "IEEE SMC Student Chapter Chair",
    "I’ve helped organise six events with student volunteers and faculty, including hands-on workshops at Nandha Engineering College.",
  ],
  [
    "Jun – Jul 2026",
    "NUX Software Solutions",
    "During my internship in Coimbatore, I practised network security and worked with Linux tools in a lab environment.",
  ],
];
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
export default function Home() {
  const [matrix, rain] = useState(false);
  const [terminal, show] = useState(false);
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".home > section, .home .cards article, #about .entry",
    );
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.add("entered");
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0, rootMargin: "0px 0px -30px" },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return (
    <main className="home">
      <Showcase />
      <div className="proof">
        <div className="wrap">
          <a href="#tracker">
            <Users />
            <span>
              <b>1,500+</b>Tracker users¹
            </span>
          </a>
          <a href="/projects">
            <Layers />
            <span>
              <b>{projects.length}</b>Projects showcased
            </span>
          </a>
          <a href="/credentials#innovation">
            <Award />
            <span>
              <b>1st prize</b>AI for Education
            </span>
          </a>
          <a href="#education">
            <GraduationCap />
            <span>
              <b>2028</b>Graduation year
            </span>
          </a>
        </div>
      </div>
      <div className="wrap">
        {" "}
        <div className="sectionNote">
          ¹ Active students reported in the{" "}
          <a href={github + "/Leetcodeurl-s"}>tracker repository →</a>
        </div>
      </div>
      <Highlights />
      <Decisions />
      <section className="wrap blockSection" id="projects">
        <span className="kicker">Interactive projects</span>
        <h2>See how it works.</h2>
        <ProjectLab />
        <ProjectLibrary />
        <a className="nextStory" href="/projects">
          Explore all case studies →
        </a>
        <details id="github">
          <summary>GitHub & coding profiles</summary>
          <a href={github}>All repositories →</a>
          <a href="https://leetcode.com/u/nanthishvaran_07/">LeetCode →</a>
          <a href="https://www.hackerrank.com/profile/nanthishvaran17">
            HackerRank →
          </a>
        </details>
      </section>
      <section className="wrap blockSection" id="about">
        <span className="kicker">Education, work & leadership</span>
        <h2>My journey</h2>
        <a className="back" href="/journey">
          Read the full story →
        </a>
        {experience.map(([year, name, body], i) => (
          <div
            className="entry"
            key={name}
            id={["education", "achievements", "leadership", "internship"][i]}
          >
            <strong>{year}</strong>
            <div>
              <h3>{name}</h3>
              <p>{body}</p>
            </div>
          </div>
        ))}
        <details id="certifications">
          <summary>Selected certifications</summary>
          <a href="/credentials">Browse all awards and credentials →</a>
          <p>Cisco Networking Academy · Ethical Hacker</p>
          <p>HarvardX · CS50’s Introduction to Cybersecurity</p>
          <p>IBM · Python 101 for Data Science</p>
          <p>NPTEL · Cryptography and Network Security</p>
          <p>NPTEL · Renewable Energy Engineering</p>
        </details>
      </section>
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
              {items.map((item) => (
                <span key={item}>{item}</span>
              ))}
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
      <section className="wrap blockSection" id="writing">
        <h2>Writing</h2>
        {blogsData.map((post) => (
          <a className="entry" key={post.slug} href={"/blog/" + post.slug}>
            <strong>
              <BookOpen size={20} />
              {post.date}
            </strong>
            <div>
              <h3>{post.title} →</h3>
              <p>{post.summary}</p>
            </div>
          </a>
        ))}
      </section>
      <section id="contact" className="wrap">
        <Contact />
        <ChatBotWidget />
      </section>

      <MatrixRain isActive={matrix} onClose={() => rain(false)} />
    </main>
  );
}
