"use client";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  MapPin,
  Copy,
  BookOpen,
  TerminalSquare,
} from "lucide-react";
import TrackerPreview from "@/components/TrackerPreview";
import Image from "next/image";
import ProjectLibrary from "@/components/ProjectLibrary";
import Contact from "@/components/sections/Contact";
import Terminal from "@/components/ui/Terminal";
import CommandPalette from "@/components/ui/CommandPalette";
import MatrixRain from "@/components/ui/MatrixRain";
import ChatBotWidget from "@/components/ui/ChatBotWidget";
import { getAudioEnabled, setAudioEnabled } from "@/utils/audio";
import { blogsData } from "@/data/portfolioData";

const github = "https://github.com/nanthishvaran17";
const linkedin = "https://www.linkedin.com/in/nanthish-s/";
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
    "IEEE Student Branch Chair",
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
  useEffect(() => {
    try {
      if (!localStorage.getItem("visited") && !location.hash) {
        welcome(true);
        localStorage.setItem("visited", "1");
      }
    } catch {}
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
              Cyber Security student. <br />
              <span>Full-stack developer.</span>
            </h2>
            <p>
              I’m a third-year student at Nandha Engineering College. I build
              tools for faculty who mentor students and foremen who manage wages
              in Tamil.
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
          <div className={"phones " + (first ? "welcome" : "")}>
            <a
              href={github + "/Mestri-Ledger"}
              aria-label="Explore Mestri Ledger on GitHub"
            >
              <Image
                priority
                width={540}
                height={1140}
                src="/mestri.png"
                alt="Tamil voice entry on Mestri Ledger"
              />
            </a>
            <a
              href={github + "/cybertrack-nexus"}
              aria-label="Explore CyberTrack Nexus on GitHub"
            >
              <Image
                priority
                width={390}
                height={866}
                src="/nexus.png"
                alt="CyberTrack Nexus faculty dashboard with sample data"
              />
            </a>
          </div>
        </div>
      </div>
      <section className="wrap blockSection" id="projects">
        <h2>Selected projects</h2>
        <TrackerPreview />
        <ProjectLibrary />
        <details id="github">
          <summary>GitHub & coding profiles</summary>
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
          <summary>Certifications</summary>
          <p>HarvardX · CS50’s Introduction to Cybersecurity</p>
          <p>IBM · Python 101 for Data Science</p>
          <p>NPTEL · Cryptography and Network Security</p>
          <p>NPTEL · Renewable Energy Engineering</p>
        </details>
      </section>
      <section className="wrap blockSection" id="skills">
        <h2>Skills & tools</h2>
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
