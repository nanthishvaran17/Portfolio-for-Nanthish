import Impact from "./Impact";
import { linkedin, milestones } from "@/data/milestones";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import ProfileTools from "./ProfileTools";

export const metadata = {
  alternates: {
    canonical: "/profile",
    types: { "application/rss+xml": "/feed.xml" },
  },
  title: "Nanthish S · Internship profile",
  description:
    "Cyber Security student graduating in 2028. Full-stack architecture, Android applications and network security experience.",
};
const work = [
  [
    "Nandha LeetCode Tracker",
    "Team lead · System architecture",
    "Listed as Coding Intelligence Platform on my resume. I led a team of three at Nandha Engineering College. I designed the verification flow to keep missing evidence separate from confirmed absences. The project repository reports 1,500+ active students across eight or more departments.",
    "FastAPI · PostgreSQL · React · Docker",
    "Leetcodeurl-s",
    "tracker",
  ],
  [
    "CyberTrack Nexus",
    "Role-based access · Faculty workflow",
    "I built a progress review workflow across four learning platforms. Students submit evidence, mentors review assigned students and department heads see the whole cohort. The student view excludes private mentor notes.",
    "Android · Java · React · FastAPI",
    "cybertrack-nexus",
    "nexus",
  ],
  [
    "Mestri Ledger",
    "Mobile development · Tamil accessibility",
    "I built a Tamil-first ledger for construction crews. A foreman can record attendance, advances and payments, then hear the remaining balance in Tamil.",
    "Flutter · Dart · Android · Offline records",
    "Mestri-Ledger",
    "ledger",
  ],
];
export default function Profile() {
  return (
    <main className="brief wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            mainEntity: {
              "@type": "Person",
              name: "Nanthish S",
              url: "https://www.nanthishvaran.me",
              sameAs: [linkedin, "https://github.com/nanthishvaran17"],
            },
          }),
        }}
      />
      <ProfileTools />
      <Impact />
      <div className="roleRoutes">
        <a href="/projects?find=FastAPI#library">Backend work →</a>
        <a href="/projects?category=AI%20%26%20data#library">AI &amp; data →</a>
        <a href="/security">Security decisions →</a>
        <details className="qr">
          <summary>Share by QR</summary>
          <img
            alt="QR code for www.nanthishvaran.me/profile"
            width="184"
            height="184"
            src="/profile-qr.svg"
          />
        </details>
      </div>
      <div className="profileResources">
        <a download href="/nanthish-kit.pdf">
          Recruiter kit · 2-page PDF ↓
        </a>
        <a href="/projects?skills=open#library">Match projects to skills ↗</a>
      </div>
      <div className="sheet">
        <div className="sheetTop">
          <div>
            <span className="kicker">Internship profile · Class of 2028</span>
            <h1>Nanthish S</h1>
            <p>Seeking software development and cybersecurity internships</p>
          </div>
          <div className="addresses">
            <span>Tamil Nadu, India</span>
            <a href="mailto:nanthishvaran17@gmail.com">
              nanthishvaran17@gmail.com
            </a>
            <a href="https://github.com/nanthishvaran17">
              github.com/nanthishvaran17
            </a>
            <a href={linkedin}>linkedin.com/in/nanthish-s-7a0a87365</a>
          </div>
        </div>
        <h2>Education & experience</h2>
        <p>
          <b>Nandha Engineering College, Erode · 2024–2028</b>
          <br />
          B.E. Computer Science and Engineering (Cyber Security), third year ·
          CGPA 8.9.
        </p>
        <p>
          <b>NUX Software Solutions, Coimbatore · June–July 2026</b>
          <br />
          Practised network security fundamentals and worked with Linux tools in
          a lab environment.
        </p>
        <h2>Selected engineering work</h2>
        {work.map(([name, role, body, tools, repo, id]) => (
          <article key={repo}>
            <h3>
              <a href={"https://github.com/nanthishvaran17/" + repo}>
                {name} <ArrowUpRight size={17} />
              </a>{" "}
              <span>{role}</span>
            </h3>
            <p>{body}</p>
            <div className="evidence">
              <strong>{tools}</strong>
              <a href={"/labs#" + id}>Try demo →</a>
            </div>
          </article>
        ))}
        <div className="evidence">
          <a href="/security">Explore security decisions →</a>
          <a href="/releases">Android builds and versions →</a>
        </div>
        <h2>Leadership & recognition</h2>
        <p>
          <b>IEEE SMC Chapter Chair</b> · Helped organise six events with
          student volunteers and faculty.
        </p>
        <p>
          <b>Innovation Day 2026</b> · First prize in AI for Education for our
          Career & Education Advisor.
        </p>
        <h2>
          <a className="courseHeading" href="/credentials#learning">
            <span>Coursework &amp; certifications</span>
            <ArrowUpRight size={19} aria-hidden="true" />
          </a>
        </h2>
        <ul className="courseList">
          {milestones
            .filter((m) =>
              [
                "cisco",
                "cs50",
                "python",
                "vector",
                "network",
                "energy",
              ].includes(m.id),
            )
            .map((m) => (
              <li key={m.id}>
                <a href={"/credentials#" + m.id}>
                  <span>
                    <small>{m.issuer}</small>
                    {m.title}
                  </span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </li>
            ))}
        </ul>
        <div className="briefActions">
          <a
            className="pill"
            href="mailto:nanthishvaran17@gmail.com?subject=Internship%20opportunity"
          >
            <Mail size={17} />
            <span>
              Email<span className="emailName"> Nanthish</span>
            </span>
          </a>
          <a className="pill surface" href="/resume.pdf" download>
            <Download size={17} />
            Resume
          </a>
        </div>
      </div>
    </main>
  );
}
