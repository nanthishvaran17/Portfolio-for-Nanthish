"use client";
import { useState } from "react";
import { stories } from "@/data/stories";
import { ShieldCheck, ArrowRight } from "lucide-react";
const examples = [
  {
    label: "Data integrity",
    question: "What did the contest service return?",
    choices: [
      [
        "Timeout",
        "No reliable evidence",
        "Pending",
        "Retry before making an attendance decision.",
      ],
      [
        "Verified entry",
        "Contest entry found",
        "Attended",
        "Zero solved problems can still mean the student participated.",
      ],
    ],
  },
  {
    label: "Access control",
    question: "Which report did the mentor request?",
    choices: [
      [
        "Another group",
        "Outside assignment",
        "Block export",
        "A mentor’s export must stay within their assigned group.",
      ],
      [
        "Assigned student",
        "Assignment matches",
        "Allow export",
        "Keep private notes out of the student copy.",
      ],
    ],
  },
  {
    label: "Accountability",
    question: "A worker earned ₹3,000. What advance was recorded?",
    choices: [
      [
        "₹500 advance",
        "₹3,000 − ₹500",
        "₹2,500 due",
        "Keep the advance visible so the worker can check the deduction.",
      ],
      [
        "No advance",
        "₹3,000 − ₹0",
        "₹3,000 due",
        "With no other payments or deductions the full wage remains due.",
      ],
    ],
  },
];
export default function Decisions() {
  const [index, set] = useState(0),
    [pick, choose] = useState(0);
  const { label, question, choices } = examples[index],
    story = stories[index];
  const [input, rule, result, detail] = choices[pick];
  return (
    <section className="decisions">
      <div className="switches">
        {examples.map((e, i) => (
          <button
            key={e.label}
            aria-pressed={index === i}
            onClick={() => {
              set(i);
              choose(0);
            }}
          >
            {["Integrity", "Access", "Wages"][i]}
          </button>
        ))}
      </div>
      <article>
        <span className="kicker">
          0{index + 1} / 03 · {label} · Sample data
        </span>
        <h2>{story.name}</h2>
        <fieldset>
          <legend>{question}</legend>
          <div className="switches">
            {choices.map(([text], i) => (
              <button
                key={text}
                aria-pressed={i === pick}
                onClick={() => choose(i)}
              >
                {text}
              </button>
            ))}
          </div>
        </fieldset>
        <div aria-live="polite" aria-atomic="true">
          <ol className="ruleFlow" key={input}>
            {[input, rule, result].map((text, i) => (
              <li key={text}>
                <small>{["Input", "Check", "Decision"][i]}</small>
                {text}
                {i < 2 ? <ArrowRight /> : <ShieldCheck />}
              </li>
            ))}
          </ol>
          <p>{detail}</p>
        </div>
        <a href={"/projects/" + story.slug}>Read the case study →</a>
      </article>
    </section>
  );
}
