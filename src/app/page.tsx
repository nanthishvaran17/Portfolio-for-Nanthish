"use client";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  MapPin,
  Copy,
  GraduationCap,
  Recycle,
  BookOpen,
  TerminalSquare,
} from "lucide-react";
import TrackerPreview from "@/components/TrackerPreview";
import Contact from "@/components/sections/Contact";
import Terminal from "@/components/ui/Terminal";
import CommandPalette from "@/components/ui/CommandPalette";
import MatrixRain from "@/components/ui/MatrixRain";
import ChatBotWidget from "@/components/ui/ChatBotWidget";
import { getAudioEnabled, setAudioEnabled } from "@/utils/audio";
import { blogsData, skillsData } from "@/data/portfolioData";

const github = "https://github.com/nanthishvaran17";
const linkedin = "https://www.linkedin.com/in/nanthish-s/";
const work = [
  {
    icon: GraduationCap,
    title: "Career & Education Advisor",
    label: "First prize · Innovation Day 2026",
    copy: "Students start with their interests and skills, explore career paths and find scholarships that fit their plans.",
    stack: "React · Node.js · SQLite",
    link: "/projects/career-advisory",
    action: "Read case study",
  },
  {
    icon: Recycle,
    title: "Smart E-Waste Exchange",
    label: "Sustainability · Team project",
    copy: "A marketplace concept that helps people list unused electronics and connect with others who can reuse or recycle them.",
    stack: "Web development · Product design",
    link: "/#contact",
    action: "Ask about the project",
  },
];
const experience = [
  [
    "2024 – 2028",
    "Nandha Engineering College",
    "Third-year B.E. Computer Science and Engineering student specialising in Cyber Security in Erode, Tamil Nadu.",
  ],
  [
    "2026",
    "IEEE Student Branch Chair",
    "I work with student volunteers and faculty to organise technical events and hands-on workshops.",
  ],
  [
    "Jun – Jul 2026",
    "NUX Software Solutions",
    "During my internship in Coimbatore, I practised network security and worked with Linux tools in a lab environment.",
  ],
];
const groups = {
  programming: "Programming",
  security: "Cyber security",
  web: "Web development",
  ai: "AI & data",
  tools: "Developer tools",
};
function ContactTimes() {
  const [now, setNow] = useState<Date>();
  useEffect(() => {
    const update = () => setNow(new Date());
    update();
    const timer = setInterval(update, 15000);
    return () => clearInterval(timer);
  }, []);
  return (
    <dl className="zones" aria-label="Current local times">
      {[
        ["India (my time)", "Asia/Kolkata"],
        ["Dubai, UAE", "Asia/Dubai"],
        ["New York, US", "America/New_York"],
        ["San Francisco, US", "America/Los_Angeles"],
      ].map(([city, timeZone]) => (
        <div key={city}>
          <dt>{city}</dt>
          <dd>
            {now?.toLocaleTimeString("en-US", {
              weekday: "short",
              hour: "numeric",
              minute: "2-digit",
              timeZone,
            }) ?? "—"}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function Home() {
  const [copyStatus, setCopyStatus] = useState("Copy email");
  const [first, welcome] = useState(false);
  const [matrix, rain] = useState(false);
  const [terminal, show] = useState(false);
  const [repos, setRepos] = useState<{ name: string; html_url: string }[]>([]);
  useEffect(() => {
    try {
      if (!localStorage.getItem("visited") && !location.hash) {
        welcome(true);
        localStorage.setItem("visited", "1");
      }
    } catch {}
    fetch(
      "https://api.github.com/users/nanthishvaran17/repos?sort=updated&per_page=3",
    )
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setRepos(data);
      })
      .catch(() => {});
  }, []);
  return (
    <main className="home">
      <div className="intro">
        <div className="wrap hero">
          <div>
            <span className="eyebrow">
              <i />
              Open to internships
            </span>
            <h1>
              Nanthish S<span>.</span>
            </h1>
            <h2>
              Cyber Security student
              <br /> & full-stack developer.
            </h2>
            <p>
              {first && "Welcome! "}I build software for students and faculty,
              from contest tracking to career guidance.
            </p>
            <div className="row actions">
              <a className="pill" href="#projects">
                View projects <ArrowDown size={18} />
              </a>
              <a className="pill surface" download href="/resume.pdf">
                Résumé <Download size={17} />
              </a>
            </div>
            <div className="row social">
              <a href={github} aria-label="GitHub">
                <Github />
              </a>
              <a href={linkedin} aria-label="LinkedIn">
                <Linkedin />
              </a>
              <span className="row">
                <MapPin size={16} />
                Tamil Nadu, India
              </span>
            </div>
          </div>
          <div className={"art " + (first ? "welcome" : "")} aria-hidden="true">
            <svg viewBox="0 0 540 520">
              <defs>
                <linearGradient id="glass" x1="0" x2=".9" y1=".1" y2=".8">
                  {[
                    "#c9faff",
                    "#50ccff",
                    "#1069fa",
                    "#1828b2",
                    "#7761ff",
                    "#d5cfff",
                  ].map((c, i) => (
                    <stop key={c} offset={i / 5} stopColor={c} />
                  ))}
                </linearGradient>
              </defs>
              {Array.from({ length: 96 }, (_, i) => (
                <rect
                  key={i}
                  x="108"
                  y="98"
                  width="324"
                  height="324"
                  rx="98"
                  transform={
                    "rotate(" +
                    (i * 1.18 - 65) +
                    " 270 260) translate(" +
                    (i - 48) * 1.55 +
                    " 0)"
                  }
                  fill="url(#glass)"
                  fillOpacity=".048"
                  stroke={i % 4 === 0 ? "#ffffff" : "url(#glass)"}
                  strokeOpacity=".65"
                  strokeWidth="1.45"
                />
              ))}
            </svg>
          </div>
        </div>
      </div>
      <section className="wrap blockSection" id="projects">
        <h2>Selected projects</h2>
        <TrackerPreview />
        <div className="cards">
          {work.map(({ icon: Icon, ...w }) => (
            <article key={w.title}>
              <Icon size={32} />
              <small>{w.label}</small>
              <h3>{w.title}</h3>
              <p>{w.copy}</p>
              <small>{w.stack}</small>
              <a href={w.link}>
                {w.action} <ArrowUpRight />
              </a>
            </article>
          ))}
        </div>
        <details id="github">
          <summary>GitHub & coding profiles</summary>
          {repos.map((r) => (
            <a key={r.name} href={r.html_url}>
              {r.name} ↗
            </a>
          ))}
          <a href={github}>All repositories ↗</a>
          <a href="https://leetcode.com/u/nanthishvaran_07/">LeetCode ↗</a>
          <a href="https://www.hackerrank.com/profile/nanthishvaran17">
            HackerRank ↗
          </a>
        </details>
      </section>
      <section className="wrap blockSection" id="about">
        <h2>About me</h2>
        {experience.map(([year, name, body], i) => (
          <div
            className="entry"
            key={name}
            id={["education", "achievements", "internship"][i]}
          >
            <strong>{year}</strong>
            <div>
              <h3>{name}</h3>
              <p>{body}</p>
            </div>
          </div>
        ))}
        <details id="certifications">
          <summary>Certifications</summary>
          <p>HarvardX · CS50’s Introduction to Cybersecurity</p>
          <p>IBM · Python 101 for Data Science</p>
          <p>NPTEL · Cryptography and Network Security</p>
          <p>NPTEL · Renewable Energy Engineering</p>
        </details>
      </section>
      <section className="wrap blockSection" id="skills">
        <h2>Skills & tools</h2>
        {Object.entries(groups).map(([key, label]) => (
          <div className="entry" key={key}>
            <strong>{label}</strong>
            <p>
              {skillsData
                .filter((s) => s.category === key)
                .map((s) => s.name)
                .join("  ·  ")}
            </p>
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
            <h3>{post.title} ↗</h3>
          </a>
        ))}
      </section>
      <section id="contact" className="wrap blockSection">
        <h2>Get in touch</h2>
        <div className="entry contact">
          <div>
            <p>
              For internships or project collaborations, reach me by email or
              LinkedIn.
            </p>
            <a href="mailto:nanthishvaran17@gmail.com">
              nanthishvaran17@gmail.com
            </a>
            <button
              className="row copy"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    "nanthishvaran17@gmail.com",
                  );
                  setCopyStatus("Email copied");
                } catch {
                  setCopyStatus("Select the address above to copy");
                }
              }}
            >
              <Copy size={16} />
              <span aria-live="polite">{copyStatus}</span>
            </button>
            <a href={linkedin}>LinkedIn ↗</a>
            <a href={github}>GitHub ↗</a>
            <ContactTimes />
            <ChatBotWidget />
          </div>
          <Contact />
        </div>
      </section>
      <footer className="wrap">
        © Nanthish S · <a href="#">Back to top ↑</a>
      </footer>
      <MatrixRain isActive={matrix} onClose={() => rain(false)} />
    </main>
  );
}
