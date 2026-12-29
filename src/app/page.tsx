"use client";
import { useEffect, useState } from "react";
import {
  ArrowDown,
  BriefcaseBusiness,
  Award,
  Users,
  Layers,
  GraduationCap,
  Download,
  Github,
  Linkedin,
  MapPin,
  Copy,
  BookOpen,
  TerminalSquare,
} from "lucide-react";
import ProjectLab from "@/components/ProjectLab";
import Showcase from "@/components/Showcase";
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
      <div className="intro">
        <svg
          className="silk"
          aria-hidden="true"
          viewBox="0 0 1440 640"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="thread">
              <stop stopColor="#739dff" stopOpacity="0" />
              <stop offset=".55" stopColor="#5278ef" />
              <stop offset="1" stopColor="#2cbdbe" />
            </linearGradient>
          </defs>
          {Array.from({ length: 40 }, (_, n) => (
            <path
              key={n}
              d={
                "M 0 " +
                (530 + n * 6) +
                " C 640 745 820 " +
                (30 + n * 13) +
                " 1120 " +
                (175 + n * 7) +
                " S 1450 " +
                (560 - n * 13) +
                " 1600 110"
              }
              fill="none"
              stroke="url(#thread)"
              strokeWidth="1.15"
            />
          ))}
        </svg>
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
              I’m a third-year student at Nandha Engineering College. I lead the
              team behind Nandha LeetCode Tracker and build Tamil-language tools
              for construction crews.
            </p>
            <div className="row actions">
              <a className="pill" href="#projects">
                Try demos <ArrowDown size={17} />
              </a>
              <a className="pill surface" href="/profile">
                <BriefcaseBusiness size={17} /> Recruiter brief
              </a>
            </div>
            <div className="row social">
              <a className="row resumeLink" href="/resume.pdf" download>
                <Download size={16} />
                Résumé
              </a>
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
          <Showcase />
        </div>
      </div>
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
              <b>20</b>Projects showcased
            </span>
          </a>
          <a href="#achievements">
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
      <section className="wrap blockSection" id="projects">
        <div className="sectionNote">
          ¹ Active students reported in the{" "}
          <a href={github + "/Leetcodeurl-s"}>tracker repository ↗︎</a>
        </div>
        <span className="kicker">Interactive projects</span>
        <h2>See how it works.</h2>
        <ProjectLab />
        <ProjectLibrary />
        <a className="nextStory" href="/projects">
          Explore all case studies →
        </a>
        <details id="github">
          <summary>GitHub & coding profiles</summary>
          <a href={github}>All repositories ↗︎</a>
          <a href="https://leetcode.com/u/nanthishvaran_07/">LeetCode ↗︎</a>
          <a href="https://www.hackerrank.com/profile/nanthishvaran17">
            HackerRank ↗︎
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
          <summary>Certifications</summary>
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
              <h3>{post.title} ↗︎</h3>
              <p>{post.summary}</p>
            </div>
          </a>
        ))}
      </section>
      <section id="contact" className="wrap blockSection">
        <span className="kicker">Internships & collaborations</span>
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
            <a href={linkedin}>LinkedIn ↗︎</a>
            <a href={github}>GitHub ↗︎</a>
            <ContactTimes />
            <ChatBotWidget />
          </div>
          <Contact />
        </div>
      </section>

      <MatrixRain isActive={matrix} onClose={() => rain(false)} />
    </main>
  );
}
