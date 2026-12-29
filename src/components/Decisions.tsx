"use client";
import { useState } from "react";
import { ArrowRight, RotateCcw, Lightbulb } from "lucide-react";
const cases = [
  [
    "Attendance",
    "A contest has ended. One student’s result hasn’t loaded. What would you record?",
    "Absent",
    "Pending verification",
    1,
    "A failed request tells me the system needs another check. Marking the student absent would put the cost of that failure on them.",
    "tracker",
  ],
  [
    "Privacy",
    "A mentor writes a private note. What should reach the student’s device?",
    "The decision only",
    "The whole record with the note hidden",
    0,
    "A hidden field can still be in the data. I want the student to receive their decision without the private note ever reaching their view.",
    "nexus",
  ],
  [
    "Payday",
    "A worker wants to check ₹2,500 in remaining wages. What should the ledger show?",
    "Only the final amount",
    "Shifts, deductions and the balance",
    1,
    "Six shifts earned ₹6,600. Subtract ₹1,000 in advances, ₹100 in expenses and ₹3,000 already paid. The worker can check each part of the ₹2,500 balance.",
    "ledger",
  ],
] as const;
export default function Decisions() {
  const [step, setStep] = useState(0),
    [pick, choose] = useState<number | null>(null);
  const [name, question, a, b, answer, why, id] = cases[step];
  return (
    <section className="workbench wrap" id="thinking">
      <div>
        <span className="kicker">Inside my notebook</span>
        <h2>
          What would <br />
          you build?
        </h2>
        <p>
          Three decisions I faced while building for students, mentors and
          construction crews. Try one, then compare it with mine.
        </p>
        <div className="prompts">
          {cases.map(([title], i) => (
            <button
              key={title}
              aria-pressed={step === i}
              onClick={() => {
                choose(null);
                setStep(i);
              }}
            >
              {title}
            </button>
          ))}
        </div>
      </div>
      <div className="paper" key={id}>
        <div className="row">
          <Lightbulb size={19} /> 0{step + 1} / 03 · {name}
        </div>
        <h3>{question}</h3>
        <div className="choices">
          {[a, b].map((option, i) => (
            <button
              key={option}
              aria-pressed={pick === i}
              onClick={() => choose(i)}
            >
              <b>{i ? "B" : "A"}</b>
              {option}
            </button>
          ))}
        </div>
        <div role="status">
          {pick !== null && (
            <div className="reason" key={pick}>
              <strong>
                {answer === pick
                  ? "We made the same choice."
                  : "I chose " + (answer ? "B" : "A") + "."}
              </strong>
              <p>{why}</p>
              <div className="row">
                <a href={"/labs#" + id}>Test it in the lab ↗</a>
                <button
                  className="row"
                  onClick={() => {
                    choose(null);
                    setStep((step + 1) % 3);
                  }}
                >
                  {step === 2 ? (
                    <>
                      Restart <RotateCcw size={15} />
                    </>
                  ) : (
                    <>
                      Next <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
