"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  Lock,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  Wallet,
  BarChart3,
  X,
  MousePointerClick,
} from "lucide-react";
import Image from "next/image";
import { stories } from "@/data/stories";
import "./pocket.css";

const apps = [
  { title: "CyberTrack", Icon: ShieldCheck, story: stories[1] },
  { title: "Mestri Ledger", Icon: Wallet, story: stories[2] },
  { title: "Tracker", Icon: BarChart3, story: stories[0] },
];
export function Sculpture({
  open,
  ta,
}: {
  open: (n: number) => void;
  ta: boolean;
}) {
  return (
    <div className="sculpture">
      <div className="paths" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className="jewel">
        <Image
          src="/nanthish.webp"
          width={1000}
          height={1000}
          alt=""
          priority
          draggable={false}
        />
      </div>
      {apps.map(({ Icon, title }, i) => (
        <button
          className="satellite"
          data-app={i}
          key={title}
          onClick={() => open(i)}
          aria-label={"Try " + title}
        >
          <span>
            <Icon strokeWidth={1.7} />
          </span>
          {title}
        </button>
      ))}
      <div className="appHint">
        <MousePointerClick size={17} />
        {ta ? "செயலியைத் தொட்டுப் பாருங்கள்" : "Select an app to try it"}
      </div>
    </div>
  );
}
function Access() {
  const [student, view] = useState(true);
  return (
    <>
      <h3>Who can read a mentor’s note?</h3>
      <div className="switcher">
        {["Student", "Assigned mentor"].map((r, i) => (
          <button
            key={r}
            aria-pressed={student === (i === 0)}
            onClick={() => view(!i)}
          >
            {r}
          </button>
        ))}
      </div>
      <div className="sampleReview" aria-live="polite" key={String(student)}>
        <small>Feedback to student</small>
        <strong>Good work on arrays. Try a timed problem next.</strong>
        <div>
          <Lock size={17} /> Mentor note
        </div>
        <p>
          {student
            ? "Private · Hidden from students"
            : "Discuss time management at our next check-in."}
        </p>
      </div>
    </>
  );
}
function Pay() {
  const [days, update] = useState(5);
  const due = days * 1200 - 3500;
  return (
    <>
      <h3 lang="ta">சம்பளம் எவ்வளவு?</h3>
      <div className="stepPay">
        <button
          disabled={!days}
          onClick={() => update(days - 1)}
          aria-label="Remove one shift"
        >
          <Minus />
        </button>
        <b>
          {days} {days === 1 ? "shift" : "shifts"}
        </b>
        <button
          disabled={days === 7}
          aria-label="Add one shift"
          onClick={() => update(days + 1)}
        >
          <Plus />
        </button>
      </div>
      <div className="cash" aria-live="polite">
        <small>₹1,200 per shift · ₹3,500 already paid</small>
        <b key={days}>₹{Math.abs(due).toLocaleString("en-IN")}</b>
        <span>
          {due < 0 ? "Credit · கூடுதல் தொகை" : "Balance due · சம்பள பாக்கி"}
        </span>
      </div>
    </>
  );
}
function Attend() {
  const [result, mark] = useState(0);
  return (
    <>
      <h3>Did the student attend?</h3>
      <div className="switcher">
        {["Timeout", "0 solves", "2 solves"].map((r, i) => (
          <button key={r} aria-pressed={result === i} onClick={() => mark(i)}>
            {r}
          </button>
        ))}
      </div>
      <div className="attendanceMini" aria-live="polite">
        <div>
          {Array.from({ length: 30 }, (_, i) => (
            <i
              key={i}
              className={
                i < 24 || (i === 24 && result)
                  ? "here"
                  : i === 24
                    ? "pending"
                    : ""
              }
            />
          ))}
        </div>
        <strong>{result ? "25 present" : "24 present · 1 pending"}</strong>
        <p>
          {
            [
              "Retry the check before marking anyone absent.",
              "Participation confirmed, even with zero solves.",
              "Participation confirmed with two accepted solutions.",
            ][result]
          }
        </p>
      </div>
    </>
  );
}
export function Pocket({
  current,
  embedded = false,
  close,
  open,
}: {
  current: number;
  embedded?: boolean;
  close: () => void;
  open: (n: number) => void;
}) {
  const { Icon, story } = apps[current];
  const [reset, clear] = useState(0);
  if (embedded)
    return (
      <div className="pocket" data-app={current}>
        <div className="example">
          {current === 0 ? <Access /> : current === 1 ? <Pay /> : <Attend />}
        </div>
        {
          <a className="openLab" href={"/labs#" + story.id}>
            Open full demo <ArrowUpRight size={16} />
          </a>
        }
      </div>
    );
  return (
    <div className="pocket" data-app={current}>
      <div className="pocketTop">
        <Icon />
        <strong>{story.name}</strong>
        <button aria-label="Reset example" onClick={() => clear(reset + 1)}>
          <RotateCcw size={17} />
        </button>
        <button onClick={close} aria-label="Close app">
          <X size={20} />
        </button>
      </div>
      <div className="example" key={current + "-" + reset}>
        {current === 0 ? <Access /> : current === 1 ? <Pay /> : <Attend />}
      </div>
      <div className="sampleFoot">
        <span>Sample data</span>
        <a href={"/labs#" + story.id}>
          Full demo <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="appDock">
        {apps.map(({ Icon, title }, i) => (
          <button
            key={title}
            aria-label={"Switch to " + title}
            aria-pressed={current === i}
            onClick={() => open(i)}
          >
            <Icon size={21} />
            {title}
          </button>
        ))}
      </div>
    </div>
  );
}
