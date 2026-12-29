"use client";
import { linkedin } from "@/data/milestones";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Pocket, Sculpture } from "./Pocket";
import Film from "./Film";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Play,
  Pause,
  ArrowDown,
  BriefcaseBusiness,
  Github,
  Linkedin,
  Download,
  ShieldCheck,
  Wallet,
  BarChart3,
} from "lucide-react";
import { stories } from "@/data/stories";

const editions = [
  {
    story: stories[1],
    icon: ShieldCheck,
    metric: "4",
    label: "Learning platforms",
    en: [
      "Who gets to see",
      "a mentor’s",
      "private notes?",
      "I built CyberTrack Nexus so students can see their progress while private mentor notes stay with the people who need them.",
    ],
    ta: [
      "ஆசிரியரின்",
      "தனிக் குறிப்புகள்",
      "யாருக்குத் தெரியும்?",
      "மாணவர்கள் தங்கள் முன்னேற்றத்தைப் பார்க்கலாம். ஆசிரியரின் தனிப்பட்ட குறிப்புகளை அனுமதி உள்ளவர்கள் மட்டுமே பார்க்கும் வகையில் CyberTrack Nexus உருவாக்கினேன்.",
    ],
  },
  {
    story: stories[2],
    icon: Wallet,
    metric: "₹2,500",
    label: "Sample balance",
    en: [
      "Can a wage",
      "ledger speak",
      "Tamil?",
      "I built Mestri Ledger for construction crews. A foreman can record a shift by voice and hear exactly how much is still owed, in Tamil.",
    ],
    ta: [
      "சம்பளக் கணக்கை",
      "தமிழிலேயே",
      "கேட்கலாமா?",
      "வேலைக்கு வந்ததைப் பேசியே பதிவு செய்யலாம். முன்பணம், செலவு போக எவ்வளவு சம்பளம் பாக்கி என்பதை மேஸ்திரி கணக்கு தமிழில் வாசிக்கும்.",
    ],
  },
  {
    story: stories[0],
    icon: BarChart3,
    metric: "80%",
    label: "Sample attendance",
    en: [
      "The sync failed.",
      "Is the student",
      "really absent?",
      "I led a team of three building Nandha LeetCode Tracker. When data is missing, we retry the check before anyone is marked absent.",
    ],
    ta: [
      "தகவல் வரவில்லை.",
      "மாணவர்",
      "வரவில்லையா?",
      "Nandha LeetCode Tracker உருவாக்கிய மூவர் குழுவை வழிநடத்தினேன். தகவல் கிடைக்காவிட்டால், வரவில்லை என்று பதிவு செய்யாமல் மீண்டும் சரிபார்க்கிறோம்.",
    ],
  },
];
const duration = 8500;
function Preview({ index }: { index: number }) {
  return index < 2 ? (
    <Image
      src={index === 0 ? "/nexus.png" : "/mestri.png"}
      width={index === 0 ? 390 : 540}
      height={index === 0 ? 866 : 1140}
      priority
      draggable={false}
      alt={editions[index].story.name + " interface"}
    />
  ) : (
    <div className="contestScreen">
      <span>NLT / WEEKLY</span>
      <strong>Attendance</strong>
      <div className="donut">
        <b>80%</b>
      </div>
      <b>48 of 60</b>
      <small>Students attended</small>
      <hr />
      <span>10 absent</span>
      <span>2 pending</span>
      <small>Sample data</small>
    </div>
  );
}
export default function Showcase() {
  const [mode, switchTo] = useState<"home" | "apps" | "stories">("home");
  const stage = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLElement | null>(null);
  function enter(next: "apps" | "stories", i: number) {
    launcher.current = document.activeElement as HTMLElement;
    go(i);
    switchTo(next);
    play(
      next === "stories" &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
    requestAnimationFrame(() => {
      const target = stage.current;
      if (!target) return;
      target.focus({ preventScroll: true });
      const rect = target.getBoundingClientRect();
      if (rect.bottom > innerHeight || rect.top < 70)
        target.scrollIntoView({ block: "center" });
    });
  }
  function home() {
    go(0);
    switchTo("home");
    play(false);
    requestAnimationFrame(() => {
      const button = launcher.current;
      if (button?.isConnected) button.focus();
      else
        stage.current?.querySelector<HTMLButtonElement>(".satellite")?.focus();
    });
  }
  const [current, go] = useState(0),
    [ta, tamil] = useState(false),
    [auto, play] = useState(false),
    [visible, display] = useState(false),
    [hover, freeze] = useState(false);
  const box = useRef<HTMLDivElement>(null),
    start = useRef([0, 0]),
    drag = useRef(false),
    timer = useRef<HTMLDivElement>(null);
  const { story, metric, label, icon: Icon } = editions[current];
  const running = mode === "stories" && auto && visible && !hover;
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function setup() {
      play(!motion.matches);
    }
    setup();
    motion.addEventListener("change", setup);
    const el = box.current!;
    let onscreen = true;
    const sync = () => display(onscreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onscreen = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      motion.removeEventListener("change", setup);
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  useEffect(() => {
    if (!running) return;
    const bar = timer.current?.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration, fill: "forwards" },
    );
    const id = setTimeout(() => go((value) => (value + 1) % 3), duration);
    return () => {
      clearTimeout(id);
      bar?.cancel();
    };
  }, [running, current]);
  function select(n: number) {
    play(false);
    go((n + 3) % 3);
  }
  function settle(el: HTMLElement) {
    el.style.setProperty("--dx", "0px");
    el.style.setProperty("--dy", "0px");
  }
  return (
    <div
      ref={box}
      className="intro signature"
      data-story={current}
      data-mode={mode}
    >
      <div className="aurora" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <svg
        className="threads"
        aria-hidden="true"
        viewBox="0 0 1000 560"
        preserveAspectRatio="none"
      >
        {Array.from({ length: 31 }, (_, i) => (
          <path
            key={i}
            d={
              "M-30 " +
              (535 + i * 2) +
              " C480 " +
              (645 - i * 6) +
              " 440 " +
              (40 + i * 15) +
              " 720 " +
              (154 + i * 9) +
              " S930 " +
              (560 - i * 19) +
              " 1110 140"
            }
          />
        ))}
      </svg>
      <div className="wrap opening">
        <div className="voice">
          <div className="byline">
            <span lang="ta">வணக்கம்</span>
            <span>Hello, I’m</span>
          </div>
          <h1 className="wordmark" aria-label="Nanthish S">
            {"Nanthish S".split("").map((letter, i) => (
              <span
                key={i}
                aria-hidden="true"
                style={{ "--n": i } as CSSProperties}
              >
                {letter === " " ? "\u00a0" : letter}
              </span>
            ))}
            <i aria-hidden="true" />
            <svg viewBox="0 0 260 31" aria-hidden="true">
              <path d="M4 24Q107 -4 253 12Q179 12 88 26" pathLength={1} />
            </svg>
          </h1>
          <div className="occupation">
            Cyber Security student <i /> Full-stack developer
          </div>
          {/* Share a grid cell so the longest story reserves room for all three. */}
          {mode === "home" ? (
            <div className="myIntro" lang={ta ? "ta" : "en"}>
              <p>
                {ta
                  ? "தருமபுரியைச் சேர்ந்த நான், மாணவர்களின் முன்னேற்றத்தைக் கண்காணிக்கவும், கட்டுமானத் தொழிலாளர்கள் தங்கள் சம்பளத்தைத் தமிழில் அறியவும் செயலிகள் உருவாக்குகிறேன்."
                  : "I’m from Dharmapuri, Tamil Nadu. I build apps that help students track their progress and construction crews check their pay in Tamil."}
              </p>
            </div>
          ) : (
            <div className="storySpace">
              {editions.map((edition, i) => {
                const words = ta ? edition.ta : edition.en;
                return (
                  <div
                    key={edition.story.id + ta}
                    className={
                      i === current ? "storyCopy narrative" : "storyCopy"
                    }
                    aria-hidden={i !== current}
                    lang={ta ? "ta" : "en"}
                  >
                    <h2>{words.slice(0, 3).join(" ")}</h2>
                    <p>{words[3]}</p>
                  </div>
                );
              })}
            </div>
          )}
          <div className="row actions">
            {mode === "home" ? (
              <button
                className="pill startStories"
                onClick={() => enter("stories", 0)}
              >
                {ta ? "என் படைப்புகள்" : "Explore work"}{" "}
                <ArrowUpRight size={18} />
              </button>
            ) : mode === "stories" ? (
              <button
                className="pill startStories"
                onClick={() => enter("apps", current)}
              >
                {ta ? "செய்து பார்" : "Try this app"} <Play size={16} />
              </button>
            ) : (
              <Link className="pill" href={"/labs#" + story.id}>
                {ta ? "செய்து பார்" : "Try this demo"}
                <ArrowDown size={17} />
              </Link>
            )}
            <Film onOpen={() => play(false)} />
          </div>
          <div className="row connections">
            <Link href="/profile">
              <BriefcaseBusiness size={17} />
              Recruiters
            </Link>
            <a href="/resume.pdf" download>
              <Download size={16} />
              Résumé
            </a>
            <a href="https://github.com/nanthishvaran17" aria-label="GitHub">
              <Github size={19} />
            </a>
            <a
              href={linkedin}
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>
            <button
              aria-label="Toggle story language"
              aria-pressed={ta}
              onClick={() => {
                play(false);
                tamil(!ta);
              }}
            >
              <span>EN</span>
              <span lang="ta">தமிழ்</span>
            </button>
          </div>
        </div>
        <div
          className="showcase"
          ref={stage}
          tabIndex={-1}
          role="region"
          aria-label="Featured project stories"
          aria-roledescription={mode === "stories" ? "carousel" : undefined}
          onKeyDown={(e) => {
            if (e.key === "Escape" && mode !== "home") {
              home();
              return;
            }
            if (mode !== "stories") return;
            if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
              e.preventDefault();
              select(current + (e.key === "ArrowRight" ? 1 : -1));
            }
          }}
        >
          {mode === "apps" ? (
            <Pocket current={current} close={home} open={select} />
          ) : (
            <>
              <div
                className="scene"
                onMouseEnter={() => freeze(true)}
                onMouseLeave={(e) => {
                  freeze(false);
                  settle(e.currentTarget);
                }}
                onPointerMove={(e) => {
                  if (
                    e.pointerType !== "mouse" ||
                    matchMedia("(prefers-reduced-motion: reduce)").matches
                  )
                    return;
                  const node = e.currentTarget,
                    r = node.getBoundingClientRect();
                  node.style.setProperty(
                    "--dx",
                    ((e.clientX - r.left) / r.width - 0.5) * 23 + "px",
                  );
                  node.style.setProperty(
                    "--dy",
                    ((e.clientY - r.top) / r.height - 0.5) * 19 + "px",
                  );
                }}
                onTouchStart={(e) => {
                  start.current = [e.touches[0].clientX, e.touches[0].clientY];
                  drag.current = false;
                }}
                onTouchMove={(e) => {
                  const x = e.touches[0].clientX - start.current[0],
                    y = e.touches[0].clientY - start.current[1];
                  if (Math.abs(x) > Math.abs(y) && Math.abs(x) > 10) {
                    drag.current = true;
                    e.currentTarget.style.setProperty(
                      "--dx",
                      Math.max(-65, Math.min(65, x / 2)) + "px",
                    );
                  }
                }}
                onTouchCancel={(e) => settle(e.currentTarget)}
                onTouchEnd={(e) => {
                  const dx = e.changedTouches[0].clientX - start.current[0],
                    dy =
                      (e.changedTouches[0].clientY || 0) -
                      (start.current[1] || 0);
                  settle(e.currentTarget);
                  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
                    drag.current = true;
                    if (mode === "home") {
                      switchTo("stories");
                      select(dx < 0 ? 0 : 2);
                    } else select(current + (dx < 0 ? 1 : -1));
                  }
                }}
                onClickCapture={(e) => {
                  if (drag.current && e.detail) {
                    e.preventDefault();
                    e.stopPropagation();
                  }
                  drag.current = false;
                }}
                onPointerDown={() => {
                  drag.current = false;
                }}
              >
                {mode === "home" ? (
                  <Sculpture open={(i) => enter("apps", i)} ta={ta} />
                ) : (
                  <>
                    <svg
                      aria-hidden="true"
                      className="silkRing"
                      viewBox="0 0 650 520"
                    >
                      <defs>
                        <linearGradient id="silk" x1="0" y1="0" x2="1" y2=".6">
                          <stop stopColor="var(--tint2)" />
                          <stop offset=".21" stopColor="var(--tint3)" />
                          <stop offset=".43" stopColor="var(--tone)" />
                          <stop offset=".64" stopColor="var(--tint)" />
                          <stop offset=".82" stopColor="var(--tint2)" />
                          <stop offset="1" stopColor="var(--highlight)" />
                        </linearGradient>
                      </defs>
                      <g fill="none" stroke="url(#silk)">
                        {Array.from({ length: 40 }, (_, i) => (
                          <path
                            key={i}
                            d={`M ${30 + i * 1.5} ${285 + i * 2} C -65 ${74 - i * 2} ${360 + i * 3} ${-31 + i * 3} 557 ${174 - i * 2} S ${226 + i * 5} ${558 - i} ${30 + i * 1.5} ${285 + i * 2}Z`}
                            strokeWidth={i % 4 === 0 ? 2.7 : 1.15}
                            opacity={0.28 + i / 68}
                          />
                        ))}
                      </g>
                    </svg>
                    <div className="halo" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="wheel">
                      {editions.map(({ story: s }, i) => {
                        const position = ["front", "next", "previous"][
                          (i - current + 3) % 3
                        ];
                        const visual = (
                          <div className="phoneSkin">
                            <Preview index={i} />
                          </div>
                        );
                        return (
                          <div key={s.id} className={"phoneSlot " + position}>
                            {i === current ? (
                              <Link
                                onFocus={() => play(false)}
                                aria-label={"Read " + s.name + " case study"}
                                href={"/projects/" + s.slug}
                              >
                                {visual}
                              </Link>
                            ) : (
                              <button
                                tabIndex={-1}
                                aria-label={"Show " + s.name}
                                onClick={() => select(i)}
                              >
                                {visual}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    <div className="statChip" key={story.id}>
                      <Icon />
                      <div>
                        <strong>{metric}</strong>
                        <small>{label}</small>
                      </div>
                    </div>
                  </>
                )}
              </div>
              {mode === "stories" && (
                <>
                  <div className="slideNav">
                    <button
                      aria-label="Previous project"
                      onClick={() => select(current - 1)}
                    >
                      <ChevronLeft />
                    </button>
                    <Link
                      onFocus={() => play(false)}
                      href={"/projects/" + story.slug}
                      aria-live={auto ? "off" : "polite"}
                    >
                      <small>0{current + 1} / 03 · CASE STUDY</small>
                      <b>
                        {story.name} <ArrowUpRight size={16} />
                      </b>
                    </Link>
                    <button
                      aria-label="Next project"
                      onClick={() => select(current + 1)}
                    >
                      <ChevronRight />
                    </button>
                    <button
                      aria-label={auto ? "Pause stories" : "Play stories"}
                      onClick={() => play(!auto)}
                    >
                      {auto ? <Pause size={16} /> : <Play size={16} />}
                    </button>
                    <div className="timer" ref={timer} />
                  </div>
                  <button className="backToN" onClick={home}>
                    ← Back to apps
                  </button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
