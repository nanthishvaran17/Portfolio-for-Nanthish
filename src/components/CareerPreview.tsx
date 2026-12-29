import { useState } from "react";
import { Compass, GraduationCap, X, ArrowUpRight } from "lucide-react";

const paths = [
  [
    "Investigating clues",
    "Cybersecurity analyst",
    "Compare two sample login histories and flag unusual times or locations.",
    "Networking and Linux",
  ],
  [
    "Building apps",
    "Software developer",
    "Build a small attendance app that keeps missing records separate from absences.",
    "JavaScript and databases",
  ],
  [
    "Finding patterns",
    "Data analyst",
    "Chart weekly contest results and explain one change in attendance.",
    "SQL and statistics",
  ],
];
export function CareerArt() {
  return (
    <span className="advisorArt" aria-hidden="true">
      <span className="dial">
        <span className="marks" />
        <span className="needle" />
        <GraduationCap />
      </span>
      <span className="honour">
        1st prize <small>AI for Education</small>
      </span>
    </span>
  );
}
export function CareerPreview({ close }: { close: () => void }) {
  const [active, set] = useState(0);
  const [, role, exercise, study] = paths[active];
  return (
    <div className="careerPreview">
      <div>
        <Compass />
        <strong>Career &amp; Education Advisor</strong>
        <button aria-label="Close advisor" onClick={close}>
          <X />
        </button>
      </div>
      <h3>What do you enjoy?</h3>
      <div className="interests">
        {paths.map(([interest], i) => (
          <button
            key={interest}
            aria-pressed={active === i}
            onClick={() => set(i)}
          >
            {interest}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <section key={active}>
          <small>One path to explore</small>
          <h4>{role}</h4>
          <p>{exercise}</p>
          <b>Start with {study}</b>
        </section>
      </div>
      <p>Interactive example with three preset paths.</p>
      <a href="/projects/career-advisory">
        Read the case study <ArrowUpRight size={17} />
      </a>
    </div>
  );
}
