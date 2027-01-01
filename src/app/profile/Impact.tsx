"use client";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Server,
  Brain,
  Database,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { stories } from "@/data/stories";
import s from "./impact.module.css";

const views = [
  {
    project: stories[0],
    role: "Full-stack",
    Icon: Database,
    section: "verification--data-integrity",
    intro:
      "I led a team of three and designed the attendance checks. A network failure could cost a student credit for a contest, so I kept incomplete results open for review.",
    question: "What did the tracker receive?",
    options: ["Timeout", "Verified entry"],
    results: [
      ["Pending", "Keep the record open and retry the check."],
      ["Attended", "Count the verified contest entry, even with zero solves."],
    ],
  },
  {
    project: stories[1],
    role: "Security",
    Icon: ShieldCheck,
    section: "android-controls-and-student-reports",
    intro:
      "I built the student review workflow around mentor assignments. The Android app checks who can export a report again when it creates the file.",
    question: "Whose report can a mentor export?",
    options: ["Assigned student", "Other student"],
    results: [
      ["Export allowed", "The report leaves out private mentor notes."],
      [
        "Export blocked",
        "This student is outside the mentor’s current assignment.",
      ],
    ],
  },
  {
    project: stories[2],
    role: "Mobile",
    Icon: Smartphone,
    section: "follow-the-money",
    intro:
      "I built a Tamil-first wage ledger for construction crews. Workers can hear their balance in Tamil and trace each deduction back to a payment or expense.",
    question: "How much was paid after the advance?",
    options: ["₹3,000", "₹4,000"],
    results: [
      ["₹2,500 due", "₹6,600 earned − ₹1,000 advance − ₹100 tea − ₹3,000 paid"],
      ["₹1,500 due", "₹6,600 earned − ₹1,000 advance − ₹100 tea − ₹4,000 paid"],
    ],
  },

  {
    project: { ...stories[0], id: "backend" },
    role: "Backend",
    Icon: Server,
    section: "verification--data-integrity",
    intro:
      "I designed the verification flow around one rule. A retry can change the attendance result without changing the number of problems solved.",
    question: "What did the retry return?",
    options: ["Still offline", "Entry · 0 solves"],
    results: [
      ["Keep pending", "No evidence yet. Leave the attendance decision open."],
      [
        "Record attendance",
        "The entry is verified. Keep the solved count at zero.",
      ],
    ],
  },
  {
    project: {
      id: "ai",
      name: "Career & Education Advisor",
      slug: "career-advisory",
      repo: "Career-And-Guidence-Apps",
    },
    role: "AI & data",
    Icon: Brain,
    section: "",
    intro:
      "Our team won first prize in AI for Education at Innovation Day 2026. We connected career suggestions to a practical next step for each student.",
    question: "What does the student want to check?",
    options: ["Skill fit", "Study costs"],
    results: [
      ["Aptitude test", "Try an assessment before choosing a study path."],
      [
        "Scholarship search",
        "Explore financial support for the chosen course.",
      ],
    ],
  },
];

export default function Impact() {
  const [index, select] = useState(0);
  const [choice, pick] = useState(0);
  useEffect(() => {
    const sync = () => {
      const i = views.findIndex(
        (v) => location.hash === "#impact-" + v.project.id,
      );
      if (i >= 0 || location.hash === "#impact") {
        select(Math.max(0, i));
        pick(0);
        if (i >= 0) document.getElementById("impact")?.scrollIntoView();
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const { project, section, intro, question, options, results } = views[index];
  return (
    <section
      id="impact"
      className={s.card}
      aria-label="30-second recruiter brief"
    >
      <div className={s.top}>
        <strong>Nanthish S · 30-second brief</strong>
        <a href="/resume.pdf">Resume ↗</a>
      </div>
      <div className={s.roles} role="group" aria-label="Choose a role">
        {views.map(({ role, Icon, project }, i) => (
          <button
            key={role}
            aria-pressed={index === i}
            onClick={() => {
              select(i);
              pick(0);
              history.replaceState(history.state, "", "#impact-" + project.id);
            }}
          >
            <Icon size={18} aria-hidden />
            {role}
          </button>
        ))}
      </div>
      <div key={project.id} className={s.grid}>
        <div>
          <h2>{project.name}</h2>
          <p>{intro}</p>
          <div className={s.links}>
            <a href={"/projects/" + project.slug}>Case study →</a>
            <a
              href={
                "https://github.com/nanthishvaran17/" +
                project.repo +
                (section ? "#" + section : "")
              }
            >
              GitHub docs <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className={s.example}>
          <span>Interactive example</span>
          <fieldset>
            <legend>{question}</legend>
            <div className={s.switches}>
              {options.map((label, i) => (
                <button
                  key={label}
                  aria-pressed={choice === i}
                  onClick={() => pick(i)}
                >
                  {label}
                </button>
              ))}
            </div>
          </fieldset>
          <output aria-live="polite" aria-atomic="true">
            <b key={choice}>{results[choice][0]}</b>
            {results[choice][1]}
          </output>
        </div>
      </div>
    </section>
  );
}
