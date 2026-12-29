"use client";
import { useState } from "react";
import { BarChart3, ArrowUpRight } from "lucide-react";

// Invented counts for this public demo. No access to student records.
const samples = [
  { name: "Week 1", solves: [4, 13, 16, 5, 2], absent: 16, pending: 4 },
  { name: "Week 2", solves: [3, 10, 20, 12, 3], absent: 10, pending: 2 },
  { name: "Week 3", solves: [2, 9, 21, 14, 6], absent: 8, pending: 0 },
];
export default function TrackerPreview() {
  const [week, setWeek] = useState(1);
  const [questions, setQuestions] = useState(false);
  const { solves, absent, pending } = samples[week];
  const attended = solves.reduce((sum, n) => sum + n, 0);
  const total = attended + absent + pending;
  const rows = questions ? solves : [attended, absent, pending];
  return (
    <div className="feature">
      <div className="story">
        <strong className="row">
          <BarChart3 size={21} />
          Featured project
        </strong>
        <h3>Nandha LeetCode Tracker</h3>
        <p>
          I led a three-person team and designed the system architecture. The
          project’s GitHub page now reports over 1,500 active students across at
          least eight departments.
        </p>
        <p>
          When a submission can’t be verified, the tracker marks it as pending.
          Faculty can follow up without counting the student as absent.
        </p>
        <div className="stack">
          {["FastAPI", "React", "PostgreSQL"].map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <a
          href="https://github.com/nanthishvaran17/Leetcodeurl-s"
          className="row"
        >
          View on GitHub <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="demo">
        <div className="row">
          <strong>Contest overview</strong>
          <select
            aria-label="Sample contest week"
            value={week}
            onChange={(e) => setWeek(Number(e.target.value))}
          >
            {samples.map((s, i) => (
              <option key={i} value={i}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
        <div className="segment">
          {["Attendance", "Problems solved"].map((label, i) => (
            <button
              key={label}
              aria-pressed={questions === Boolean(i)}
              onClick={() => setQuestions(Boolean(i))}
            >
              {label}
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="metric">
            <b>
              {questions
                ? solves.reduce((sum, n, i) => sum + i * n, 0)
                : Math.round((attended / total) * 100) + "%"}
            </b>{" "}
            {questions
              ? "total solves"
              : attended + " of " + total + " attended"}
          </div>
          {rows.map((n, i) => (
            <div className="dataRow" key={i}>
              <span>
                {questions ? i + " of 4" : ["Attended", "Absent", "Pending"][i]}
              </span>
              <div aria-hidden="true">
                <i
                  style={{
                    width: (100 * n) / (questions ? attended : total) + "%",
                  }}
                />
              </div>
              <b>{n}</b>
            </div>
          ))}
        </div>
        <small>Interactive demo · Sample student counts</small>
      </div>
    </div>
  );
}
