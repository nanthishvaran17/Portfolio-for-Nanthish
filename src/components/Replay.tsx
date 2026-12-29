"use client";
import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Play,
  Pause,
  RotateCcw,
  Database,
  Fingerprint,
  FileCheck2,
  ChevronRight,
  Link2,
} from "lucide-react";
import { stories } from "@/data/stories";
import "./replay.css";
const simulations = [
  {
    label: "Contest tracker",
    question: "What did the contest return?",
    cases: [
      [
        "Timeout",
        "No response",
        "Evidence missing",
        "Pending review",
        "Keep the record open for a retry. An outage shouldn’t count against a student.",
      ],
      [
        "Zero solves",
        "Participation confirmed",
        "0 accepted solutions",
        "Present",
        "A student participated even though none of their answers passed. Attendance and performance stay separate.",
      ],
      [
        "Two solves",
        "Participation confirmed",
        "2 accepted solutions",
        "Present",
        "Faculty can see that the student attended and solved two problems.",
      ],
    ],
  },
  {
    label: "CyberTrack",
    question: "Who is opening the review?",
    cases: [
      [
        "Student",
        "Own submission",
        "Exclude mentor notes",
        "Feedback only",
        "Students can read their decisions and feedback. The mentor’s private note stays out of their view.",
      ],
      [
        "Mentor",
        "Assigned student",
        "Assignment matches",
        "Notes available",
        "The assigned mentor can review this submission and add a private note.",
      ],
      [
        "Other staff",
        "Unassigned student",
        "Assignment missing",
        "Access denied",
        "A staff account alone doesn’t grant access to another mentor’s students.",
      ],
    ],
  },
  {
    label: "Mestri Ledger",
    question: "How much has been paid?",
    cases: [
      [
        "₹3,000",
        "5 shifts × ₹1,200",
        "₹500 advance + ₹3,000 paid",
        "₹2,500 due",
        "Subtract the advance and payment once from ₹6,000 earned. This is the amount still owed to the worker.",
      ],
      [
        "₹5,500",
        "5 shifts × ₹1,200",
        "₹500 advance + ₹5,500 paid",
        "Settled",
        "The advance and payment cover all ₹6,000 earned. No further payment is due.",
      ],
      [
        "₹5,600",
        "5 shifts × ₹1,200",
        "₹500 advance + ₹5,600 paid",
        "₹100 credit",
        "The recorded payments exceed earnings by ₹100. Keep that credit visible for the next settlement.",
      ],
    ],
  },
];
const phases = ["Input", "Rule", "Result"];
const icons = [Database, Fingerprint, FileCheck2];
export default function Replay() {
  const [project, pick] = useState(0),
    [choice, change] = useState(0),
    [step, seek] = useState(0),
    [playing, play] = useState(false),
    [copied, copy] = useState("");
  const sim = simulations[project],
    data = sim.cases[choice];
  useEffect(() => {
    function load() {
      const params = new URLSearchParams(location.search);
      const i = stories.findIndex((s) => s.id === params.get("demo"));
      const c = Number(params.get("case"));
      pick(i < 0 ? 0 : i);
      change([0, 1, 2].includes(c) ? c : 0);
      seek(0);
      play(false);
      copy("");
    }
    load();
    window.addEventListener("popstate", load);
    return () => window.removeEventListener("popstate", load);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const id = setTimeout(() => {
      seek(step + 1);
      if (step === 1) play(false);
    }, 1800);
    return () => clearTimeout(id);
  }, [step, playing, project, choice]);
  function url(p: number, c: number) {
    return "/systems?demo=" + stories[p].id + "&case=" + c;
  }
  function start(p: number, c: number) {
    pick(p);
    change(c);
    seek(0);
    copy("");
    play(!matchMedia("(prefers-reduced-motion: reduce)").matches);
    history.replaceState(history.state, "", url(p, c));
  }
  return (
    <section
      className="replay"
      data-project={project}
      aria-label="Engineering replay"
    >
      <div className="replayTabs">
        {simulations.map((s, i) => (
          <button
            key={s.label}
            aria-pressed={project === i}
            onClick={() => start(i, 0)}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div className="replayPanel">
        <div className="machine" aria-hidden="true">
          <div className="wiring" />
          {icons.map((Icon, i) => (
            <div
              key={i}
              className="level"
              data-active={step === i}
              data-lit={step >= i}
            >
              <div className="plate">
                <Icon strokeWidth={1.6} />
              </div>
              <span>
                0{i + 1} · {phases[i]}
              </span>
            </div>
          ))}
        </div>
        <div className="inspector">
          <h2>{sim.question}</h2>
          <div className="cases">
            {sim.cases.map(([label], i) => (
              <button
                key={label}
                aria-pressed={choice === i}
                onClick={() => start(project, i)}
              >
                {label}
              </button>
            ))}
          </div>
          <div className="trace" key={project + "-" + choice}>
            {phases.map((phase, i) => (
              <button
                key={phase}
                aria-pressed={step === i}
                onClick={() => {
                  play(false);
                  seek(i);
                }}
              >
                <span>{phase}</span>
                <strong>{data[i + 1]}</strong>
                <ChevronRight size={16} />
              </button>
            ))}
          </div>
          <div className="transport">
            <button
              onClick={() => {
                if (step === 2) seek(0);
                play(!playing);
              }}
            >
              {playing ? <Pause /> : step === 2 ? <RotateCcw /> : <Play />}
              {playing ? "Pause" : step === 2 ? "Replay" : "Play"}
            </button>
            <button
              onClick={() => {
                play(false);
                seek((step + 1) % 3);
              }}
            >
              {step === 2 ? "Start over" : "Next step"}
              <ChevronRight />
            </button>
            <button
              aria-label="Copy scenario link"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(
                    location.origin + url(project, choice),
                  );
                  copy("Link copied");
                } catch {
                  copy("Copy the address in your browser");
                }
              }}
            >
              <Link2 />
              {copied || "Share"}
            </button>
          </div>
          <div aria-live="polite" className="insight">
            <b>
              {phases[step]} · {data[step + 1]}
            </b>
            <p>
              {step === 2
                ? data[4]
                : step === 0
                  ? [
                      "Start with the evidence available for one registered student.",
                      "Start with the viewer’s relationship to this submission.",
                      "Start with the worker’s shifts and agreed daily wage.",
                    ][project]
                  : [
                      "Check participation before counting accepted solutions.",
                      "Check the role and the assigned students before showing private information.",
                      "Subtract the advance and the recorded payment from earnings.",
                    ][project]}
            </p>
          </div>
          <a
            className="replaySource"
            href={"/projects/" + stories[project].slug}
          >
            Read the case study <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
