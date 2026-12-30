"use client";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  X,
  ShieldCheck,
  AudioLines,
  BarChart3,
} from "lucide-react";
import Image from "next/image";
const frames = [
  {
    tag: "Nanthish S · Nandha Engineering College",
    title: "Who will use this?",
    text: "I study cybersecurity. My projects start with questions from students, mentors and construction crews.",
    link: "/journey",
    cta: "My journey",
  },
  {
    tag: "01 / CyberTrack Nexus",
    title: "Who can read a mentor’s notes?",
    text: "A student needs feedback. A mentor needs a private space for notes. I built separate views for both.",
    link: "/projects/cybertrack-nexus",
    cta: "Explore access",
  },
  {
    tag: "02 / Mestri Ledger",
    title: "சம்பளம் எவ்வளவு?",
    text: "How much am I owed? A construction crew can hear the answer in Tamil, after advances and payments.",
    link: "/projects/mestri-ledger",
    cta: "Explore the ledger",
  },
  {
    tag: "03 / Nandha LeetCode Tracker",
    title: "A timeout isn’t an absence.",
    text: "I led a team of three to build a contest tracker. When evidence is missing, the result stays pending.",
    link: "/systems?demo=tracker",
    cta: "Replay the decision",
  },
];
const lengthMs = 5000;
export default function Film({
  onOpen,
  ta = false,
}: {
  onOpen: () => void;
  ta?: boolean;
}) {
  const modal = useRef<HTMLDialogElement>(null),
    bar = useRef<HTMLDivElement>(null),
    elapsed = useRef(0);
  const [active, setActive] = useState(false),
    [playing, play] = useState(false),
    [index, show] = useState(0),
    [done, finish] = useState(false);
  const frame = frames[index];
  function seek(i: number) {
    elapsed.current = 0;
    finish(false);
    show(i);
    if (bar.current) bar.current.style.transform = "scaleX(0)";
  }
  function toggle() {
    if (done) seek(0);
    play(!playing);
  }
  useEffect(() => {
    if (!playing) return;
    let tick = 0,
      prior = performance.now();
    function advance(now: number) {
      elapsed.current += Math.max(0, now - prior);
      prior = now;
      if (bar.current)
        bar.current.style.transform =
          "scaleX(" + Math.min(1, elapsed.current / lengthMs) + ")";
      if (elapsed.current >= lengthMs) {
        if (index === frames.length - 1) {
          finish(true);
          play(false);
        } else seek(index + 1);
        return;
      }
      tick = requestAnimationFrame(advance);
    }
    tick = requestAnimationFrame(advance);
    const hide = () => {
      if (document.hidden) play(false);
    };
    document.addEventListener("visibilitychange", hide);
    return () => {
      cancelAnimationFrame(tick);
      document.removeEventListener("visibilitychange", hide);
    };
  }, [playing, index]);
  return (
    <>
      <button
        className="watch"
        onClick={() => {
          onOpen();
          seek(0);
          setActive(true);
          play(!matchMedia("(prefers-reduced-motion: reduce)").matches);
          modal.current?.showModal();
        }}
      >
        <span>
          <Play size={14} fill="currentColor" />
        </span>
        {ta ? "அறிமுகம்" : "Watch intro"} <small>0:20</small>
      </button>
      <dialog
        className="film"
        aria-label="Nanthish’s portfolio intro"
        ref={modal}
        onClose={() => {
          play(false);
          setActive(false);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            seek((index + (e.key === "ArrowRight" ? 1 : 3)) % 4);
          }
          if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        {active && (
          <div className="filmBody" data-shot={index} data-playing={playing}>
            <div className="filmTop">
              <b>Nanthish S</b>
              <span>0{index + 1} / 04</span>
              <button
                aria-label="Close intro"
                onClick={() => modal.current?.close()}
              >
                <X />
              </button>
            </div>
            <div key={index} className="shot">
              <div className="poster" aria-hidden="true">
                {index === 0 ? (
                  <svg className="signed" viewBox="0 0 200 200">
                    <path
                      d="M29 157 65 41 132 157 169 41"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="23"
                      fill="none"
                      stroke="currentColor"
                      pathLength={1}
                    />
                    <circle cx="163" cy="158" r="12" fill="#12c8ac" />
                  </svg>
                ) : index === 3 ? (
                  <div className="filmGraph">
                    <BarChart3 />
                    <b>48 / 60</b>
                    <span>Sample attendance</span>
                    <div>
                      {Array.from({ length: 60 }, (_, i) => (
                        <i key={i} style={{ animationDelay: i * 15 + "ms" }} />
                      ))}
                    </div>
                    <small>10 absent · 2 pending</small>
                  </div>
                ) : (
                  <>
                    <Image
                      src={index === 1 ? "/nexus.png" : "/mestri.png"}
                      width={300}
                      height={640}
                      alt=""
                      loading="eager"
                    />
                    <strong>
                      {index === 1 ? (
                        <>
                          <ShieldCheck />
                          Private notes
                        </>
                      ) : (
                        <>
                          <AudioLines />
                          தமிழ்
                        </>
                      )}
                    </strong>
                  </>
                )}
              </div>
              <div className="caption">
                <small>{frame.tag}</small>
                <h2 lang={index === 2 ? "ta" : "en"}>{frame.title}</h2>
                <p>{frame.text}</p>
                <a href={frame.link}>
                  {frame.cta}
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
            <div className="filmControl">
              <button
                aria-label={
                  done ? "Replay intro" : playing ? "Pause intro" : "Play intro"
                }
                onClick={toggle}
              >
                {done ? <RotateCcw /> : playing ? <Pause /> : <Play />}
              </button>
              <div className="clips">
                {frames.map(({ tag }, i) => (
                  <button
                    key={tag}
                    aria-label={"Jump to " + tag}
                    aria-pressed={i === index}
                    onClick={() => seek(i)}
                  >
                    <span>
                      <i
                        key={String(index === i)}
                        ref={i === index ? bar : null}
                        style={{
                          transform: i < index ? "scaleX(1)" : "scaleX(0)",
                        }}
                      />
                    </span>
                  </button>
                ))}
              </div>
              <button
                aria-label="Previous scene"
                onClick={() => seek((index + 3) % 4)}
              >
                <ChevronLeft />
              </button>
              <button
                aria-label="Next scene"
                onClick={() => seek((index + 1) % 4)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
