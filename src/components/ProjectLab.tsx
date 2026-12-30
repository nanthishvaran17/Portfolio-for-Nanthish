"use client";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Link2,
  ShieldCheck,
  Wallet,
  RotateCcw,
} from "lucide-react";
import { stories } from "@/data/stories";
import TrackerPreview from "./TrackerPreview";
const studies = [
  {
    id: "tracker",
    title: "Contest tracker",
    topic: "Data quality",
    question: "A request times out. Should the student be counted as absent?",
    answer:
      "Keep the result pending and retry. A confirmed participant with zero solved problems still counts as present. Try changing the week and compare attendance with the number of students who solved zero problems.",
    exercise:
      "Write a test for three cases — missing evidence, confirmed attendance with zero solves and a confirmed absence. Only the last case should increase the absence count.",
  },
  {
    id: "nexus",
    title: "CyberTrack Nexus",
    topic: "Access control",
    question:
      "Can a student read a private mentor note by opening another screen?",
    answer:
      "The Android app checks the signed-in role and the relationship to each record. Student access excludes mentor notes even on the student’s own record. The web API enforces its access rules separately.",
    exercise:
      "Select Staff, then Student. List which records each role can view. Design a permission test that would fail if a private note ever reached the student view.",
  },
  {
    id: "ledger",
    title: "Mestri Ledger",
    topic: "Accounting logic",
    question: "How much is due after advances, expenses and payments?",
    answer:
      "Multiply shifts by the daily rate, then subtract each deduction and recorded payment once. If the result is negative, show a credit so the next payment can account for it.",
    exercise:
      "Start with the default values, then change the payment to ₹5,500. The balance should be zero. Add ₹100 more and check that it appears as a credit.",
  },
];
const roles = [
  [
    "HOD",
    "Whole department",
    "Manage local access and restore backups.",
    "All department records",
  ],
  [
    "Admin",
    "Whole department",
    "Assign mentors and import or export records.",
    "Department records and mentor assignments",
  ],
  [
    "Staff",
    "Assigned students",
    "Review submissions and add private mentor notes.",
    "Assigned student work and mentor notes",
  ],
  [
    "Student",
    "Own work",
    "Submit progress and check review decisions.",
    "Personal submissions and decisions only",
  ],
];
function RoleDemo() {
  const [index, select] = useState(2);
  const [role, scope, action, records] = roles[index];
  return (
    <div className="feature">
      <div className="story">
        <strong className="row">
          <ShieldCheck size={20} />
          Android access model
        </strong>
        <h3>CyberTrack Nexus</h3>
        <p>
          A department needs to see progress across four learning platforms. A
          student needs feedback on their own work. I built separate views for
          these different responsibilities.
        </p>
        <p>Switch roles to see how the same review workflow changes.</p>
        <div className="stack">
          <span>Java</span>
          <span>React</span>
          <span>FastAPI</span>
        </div>
        <a
          className="row"
          href="https://github.com/nanthishvaran17/cybertrack-nexus"
        >
          View on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="demo">
        <strong>Choose a role</strong>
        <div className="segment roleTabs">
          {roles.map(([name], i) => (
            <button
              key={name}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              {name}
            </button>
          ))}
        </div>
        <div key={role} className="permissions" aria-live="polite">
          <h4>{scope}</h4>
          <div>
            <span>Can view</span>
            {records}
          </div>
          <div>
            <span>Can do</span>
            {action}
          </div>
        </div>
        <small>Interactive example · No student records</small>
      </div>
    </div>
  );
}
const initial = [6, 1100, 1000, 100, 3000];
const rupee = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
function WageDemo() {
  const [values, set] = useState(initial);
  const [spoken, announce] = useState("");
  const [voice, chooseVoice] = useState<SpeechSynthesisVoice>();
  useEffect(() => {
    if (!window.speechSynthesis) return;
    const engine = window.speechSynthesis;
    const update = () =>
      chooseVoice(
        engine
          .getVoices()
          .find((v) => v.localService && /^ta(-|_|$)/i.test(v.lang)),
      );
    update();
    engine.addEventListener("voiceschanged", update);
    return () => engine.removeEventListener("voiceschanged", update);
  }, []);
  const [days, rate, advance, cost, paid] = values;
  const due = days * rate - advance - cost - paid;
  const tamilBalance =
    (due < 0 ? "கூடுதலாக வழங்கிய தொகை " : "கொடுக்க வேண்டிய தொகை ") +
    Math.floor(Math.abs(due)) +
    " ரூபாய்" +
    (due % 1 ? " 50 பைசா" : "");
  useEffect(() => {
    announce("");
  }, [due]);
  function readBalance() {
    if (!voice) return;
    const phrase = new SpeechSynthesisUtterance(tamilBalance);
    phrase.voice = voice;
    phrase.lang = voice.lang;
    phrase.onerror = () =>
      announce("Audio unavailable. The Tamil balance is shown above.");
    const engine = window.speechSynthesis;
    if (!engine.speaking && !engine.pending) engine.speak(phrase);
  }
  return (
    <div className="feature">
      <div className="story">
        <strong className="row">
          <Wallet size={20} />
          Tamil-first Android app
        </strong>
        <h3>Mestri Ledger</h3>
        <p>
          A foreman needs to settle a week’s wages without searching through
          messages and notebooks. I designed a ledger that keeps shifts,
          deductions and payments together.
        </p>
        <p>
          Try the calculation here. The Android app also supports Tamil voice
          input.
        </p>
        <a
          className="row"
          href="https://github.com/nanthishvaran17/Mestri-Ledger"
        >
          View on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="demo">
        <div className="row">
          <strong>Weekly wages</strong>
          <button className="row" onClick={() => set(initial)}>
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
        <div className="wages">
          {[
            "Shifts",
            "Daily rate (₹)",
            "Advance (₹)",
            "Expenses (₹)",
            "Already paid (₹)",
          ].map((name, i) => (
            <label key={name}>
              {name}
              <input
                type="number"
                min={0}
                max={i ? 999999 : 7}
                step={i ? 1 : 0.5}
                value={values[i] || ""}
                placeholder="0"
                onChange={(e) => {
                  const n = Math.max(0, Number(e.target.value) || 0);
                  set(
                    values.map((v, j) =>
                      i === j
                        ? Math.min(
                            i ? 999999 : 7,
                            i ? Math.round(n) : Math.round(n * 2) / 2,
                          )
                        : v,
                    ),
                  );
                }}
              />
            </label>
          ))}
        </div>
        <div className="balance" aria-live="polite">
          <span>{due < 0 ? "Credit" : "Balance due"}</span>
          <b>{rupee.format(Math.abs(due))}</b>
        </div>
        <p lang="ta" className="py-3 text-sm">
          {tamilBalance}
        </p>
        {voice && (
          <button className="row py-3" onClick={readBalance}>
            Listen in Tamil
          </button>
        )}
        <small role="status">
          {spoken || (!voice ? "Audio needs an on-device Tamil voice." : "")}
        </small>
        <small>Sample calculation · Up to seven shifts</small>
      </div>
    </div>
  );
}
export default function ProjectLab({ fixed }: { fixed?: number }) {
  const [active, set] = useState(fixed ?? 0);
  const [copied, copy] = useState("");
  useEffect(() => {
    if (fixed !== undefined) return;
    function sync() {
      const index = studies.findIndex(
        (item) => "#" + item.id === location.hash,
      );
      if (index >= 0) {
        set(index);
        copy("");
        document.getElementById("projects")?.scrollIntoView();
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [fixed]);
  const current = studies[active];
  return (
    <div className="lab">
      {fixed === undefined && (
        <div
          className="labTabs"
          role="group"
          aria-label="Choose a project demo"
        >
          {studies.map((item, i) => (
            <button
              aria-pressed={active === i}
              key={item.id}
              onClick={() => {
                history.replaceState(history.state, "", "#" + item.id);
                set(i);
                copy("");
              }}
            >
              {item.title}
            </button>
          ))}
        </div>
      )}
      <div key={current.id} className="labContent">
        {active === 0 ? (
          <TrackerPreview />
        ) : active === 1 ? (
          <RoleDemo />
        ) : (
          <WageDemo />
        )}
        <div className="lesson">
          {fixed === undefined && (
            <a href={"/projects/" + stories[active].slug}>Case study →</a>
          )}
          <a href={"/systems?demo=" + current.id}>Replay the logic →</a>
          <details>
            <summary>
              <BookOpen size={18} />
              Student exercise · {current.topic}
            </summary>
            <div>
              <h3>{current.question}</h3>
              <p>{current.answer}</p>
              <strong>Try it yourself</strong>
              <p>{current.exercise}</p>
            </div>
          </details>
          <button
            className="row"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(
                  location.origin + "/labs#" + current.id,
                );
                copy("Link copied");
              } catch {
                if (fixed === undefined) location.hash = current.id;
                copy("Copy browser URL");
              }
            }}
          >
            <Link2 size={17} />
            <span aria-live="polite">{copied || "Share demo"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
