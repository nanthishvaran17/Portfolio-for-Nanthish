"use client";
import { useRef, useState, useEffect } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Pause,
  Play,
  Clapperboard,
  Github,
  Linkedin,
  Mail,
  ChevronRight,
  Volume2,
} from "lucide-react";
import { CareerArt, CareerPreview } from "@/components/CareerPreview";
import Film from "@/components/Film";
import { Pocket } from "@/components/Pocket";
import { useHomeMotion } from "@/components/useHomeMotion";
import RailStory from "@/components/RailStory";
import Postcards from "@/components/Postcards";
import Valley from "@/components/Valley";
import { Highlights } from "@/components/Honors";
import { projects } from "@/data/projects";
import { stories } from "@/data/stories";
import { linkedin } from "@/data/milestones";
import "./valley.css";

const old: Record<string, string> = {
  tracker: "/labs#tracker",
  ledger: "/labs#ledger",
  nexus: "/labs#nexus",
  library: "/projects#library",
  skills: "/studio#skills",
  education: "/journey",
  about: "/journey",
  thinking: "/labs#thinking",
  writing: "/blog",
  certifications: "/credentials",
  leadership: "/credentials#smc",
  internship: "/credentials#nux",
  achievements: "/credentials#innovation",
  github: "/studio#github",
};
const copy = [
  [
    "Career & Education Advisor",
    "Our team won first prize in AI for Education at Innovation Day 2026.",
    "Innovation Day 2026 கல்விக்கான AI பிரிவில் எங்கள் குழுவுக்கு முதல் பரிசு.",
  ],
  [
    "Mestri Ledger",
    "I built a voice-enabled ledger that reads out each worker’s remaining pay in Tamil.",
    "வாரச் சம்பளத்தைத் தமிழில் தெரிந்துகொள்ள உதவும் செயலி.",
  ],
  [
    "Nandha LeetCode Tracker",
    "I designed the system that helps faculty verify contest attendance and track progress.",
    "தகவல் வராதபோது மாணவரை வரவில்லை எனப் பதிவு செய்யாமல் மீண்டும் சரிபார்க்கலாம்.",
  ],
];
export default function Home() {
  const [ta, tamil] = useState(false),
    [paused, pause] = useState(true),
    [selected, pick] = useState(2);
  useHomeMotion(paused);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      tamil(localStorage.getItem("story-language") === "ta");
    } catch {}
    const sync = () => {
      const key = location.hash.slice(1);
      if (Object.hasOwn(old, key)) location.replace(old[key]);
    };
    sync();
    window.addEventListener("hashchange", sync);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => pause(motion.matches);
    change();
    motion.addEventListener("change", change);
    return () => {
      window.removeEventListener("hashchange", sync);
      motion.removeEventListener("change", change);
    };
  }, []);
  return (
    <main className="home landscape">
      <section className="valleyHero" data-paused={paused}>
        <Valley />
        <div className="welcome" lang={ta ? "ta" : "en"}>
          <div className="salute">
            <span>{ta ? "சைபர் பாதுகாப்பு" : "Cybersecurity"}</span> <i />{" "}
            {ta ? "மென்பொருள் உருவாக்கம்" : "Full-stack development"}
          </div>
          <h1>
            Nanthish S<span>.</span>
            <svg className="inkStroke" viewBox="0 0 288 20" aria-hidden="true">
              <path d="M4 15 Q90 -1 282 9 Q196 8 137 17" pathLength="1" />
            </svg>
          </h1>
          <p>
            {ta
              ? "நந்தா பொறியியல் கல்லூரியில் மூன்றாம் ஆண்டு படிக்கிறேன். Nandha LeetCode Tracker உருவாக்கிய மூவர் குழுவை வழிநடத்தினேன்."
              : "I’m a third-year student at Nandha Engineering College in Erode. I led the team of three that built Nandha LeetCode Tracker."}
          </p>
          <div className="valleyActions">
            <a className="pill" href="#projects">
              {ta ? "படைப்புகள்" : "See my work"}
              <ArrowDown size={17} />
            </a>
            <Film ta={ta} onOpen={() => {}} />
          </div>
        </div>
        <div className="stationBar wrap">
          <a href="#ride">
            <Clapperboard size={17} aria-hidden="true" />
            {ta ? "என் கதை" : "My story"}
            <small>{ta ? "500 கி.மீ." : "500 km"}</small>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
          <div>
            <button
              aria-label="Toggle story language"
              aria-pressed={ta}
              onClick={() => {
                tamil(!ta);
                try {
                  localStorage.setItem("story-language", ta ? "en" : "ta");
                } catch {}
              }}
            >
              {ta ? "English" : "தமிழ்"}
            </button>
            <button
              aria-label={paused ? "Play landscape" : "Pause landscape"}
              onClick={() => pause(!paused)}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
      </section>
      <section id="projects" className="wrap workGallery">
        <div className="spread">
          <h2>{ta ? "என் படைப்புகள்" : "Selected work"}</h2>
          <a href="/projects">
            {ta ? "அனைத்தும்" : "All projects"} ({projects.length}){" "}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="designs">
          {[2, 0, 1].map((i, n) => {
            const slug = ["career-advisory", stories[2].slug, stories[0].slug][
              i
            ];
            return (
              <article key={i} className="design" data-id={i}>
                <button
                  className="cover"
                  onPointerMove={(e) => {
                    if (e.pointerType !== "mouse") return;
                    const el = e.currentTarget;
                    const r = el.parentElement!.getBoundingClientRect();
                    const x = (e.clientX - r.left) / r.width;
                    const y = (e.clientY - r.top) / el.offsetHeight;
                    el.style.setProperty("--turn", (x - 0.5) * 14 + "deg");
                    el.style.setProperty("--lift", (0.5 - y) * 12 + "deg");
                    el.style.setProperty(
                      "--shine",
                      x * 100 + "% " + y * 100 + "%",
                    );
                  }}
                  onPointerLeave={(e) => {
                    for (const key of ["--turn", "--lift", "--shine"])
                      e.currentTarget.style.removeProperty(key);
                  }}
                  onClick={() => {
                    pick(i === 0 ? 3 : i);
                    dialog.current?.showModal();
                  }}
                  aria-label={"Try " + copy[i][0]}
                >
                  <span className="sequence">0{n + 1} / 03</span>
                  {i === 2 ? (
                    <div className="chartPrint">
                      <small>CONTEST REPORT / SAMPLE</small>
                      <b>
                        48 <em>of 60</em>
                      </b>
                      <span>Students attended</span>
                      <div>
                        {Array.from({ length: 60 }, (_, j) => (
                          <i
                            key={j}
                            style={{
                              animationDelay:
                                (j % 10) * 30 + Math.floor(j / 10) * 40 + "ms",
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  ) : i === 0 ? (
                    <CareerArt />
                  ) : (
                    <div className="payPrint">
                      <span lang="ta">சம்பள பாக்கி</span>
                      <b>₹2,500</b>
                      <div>
                        <Volume2 />
                        {[
                          6, 11, 19, 28, 13, 26, 33, 19, 9, 27, 15, 11, 6, 14,
                          22, 9, 5,
                        ].map((h, j) => (
                          <i
                            style={{
                              height: h,
                              animationDelay: j * 0.07 + "s",
                            }}
                            key={j}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                  <span className="tryNow">
                    <Play size={13} fill="currentColor" />
                    {ta ? "செய்து பார்" : "Try demo"}
                  </span>
                </button>
                <a href={"/projects/" + slug}>
                  {copy[i][0]}
                  <ArrowUpRight size={19} />
                </a>
                <p>{copy[i][ta ? 2 : 1]}</p>
                <div className="toolRow">
                  {[
                    ["React", "Node.js", "SQLite"],
                    ["Android", "Tamil voice"],
                    ["FastAPI", "React", "PostgreSQL"],
                  ][i].map((tool) => (
                    <span key={tool}>{tool}</span>
                  ))}
                </div>
                <details className="reason">
                  <summary>
                    {ta ? "ஏன் இப்படி?" : "Why I built it this way"}
                  </summary>
                  <p>
                    {
                      (ta
                        ? [
                            "மாணவர்கள் தங்களுக்குப் பிடித்த துறையைத் தேர்ந்தெடுத்து, திறனைச் சோதித்து, உதவித்தொகையையும் தேடலாம்.",
                            "முன்பணம் போக இன்னும் எவ்வளவு தர வேண்டும்? அந்தத் தொகையைத் தமிழில் கேட்கலாம்.",
                            "போட்டி முடிவு வரவில்லை என்றால் மாணவர் பங்கேற்கவில்லை என்று அர்த்தமில்லை. உறுதி செய்யும் வரை காத்திருக்கிறோம்.",
                          ]
                        : [
                            "Once students find a career they like, they still need to know what to learn and how to pay for it. We paired recommendations with aptitude tests and a scholarship search.",
                            "After six shifts and an advance, how much is still due? I made the ledger read the balance aloud in Tamil so everyone can check it together.",
                            "If a contest result arrives late, a student could be marked absent by mistake. I added a pending state so faculty can check before deciding.",
                          ])[i]
                    }
                  </p>
                  <a
                    href={
                      "https://github.com/nanthishvaran17/" +
                      projects[[4, 2, 0][i]][0]
                    }
                  >
                    <Github size={16} /> {ta ? "குறியீடு" : "View source"} ↗
                  </a>
                </details>
              </article>
            );
          })}
        </div>
        <a className="studioStrip" href="/studio">
          <div className="cubeSpace" aria-hidden="true">
            <div className="signatureCube">
              {["N", "</>", "S", ">_", "✦", "✦"].map((face, i) => (
                <i key={i}>{face}</i>
              ))}
            </div>
          </div>
          <b>{ta ? "ஸ்டுடியோ" : "Explore the studio"}</b>
          <span>3D showcase · Skills · Terminal</span>
          <ChevronRight />
        </a>
        <dialog
          className="trial"
          aria-label="Interactive sample"
          ref={dialog}
          onClick={(e) => {
            if (e.target === dialog.current) dialog.current.close();
          }}
        >
          {selected === 3 ? (
            <CareerPreview close={() => dialog.current?.close()} />
          ) : (
            <Pocket
              current={selected}
              close={() => dialog.current?.close()}
              open={pick}
            />
          )}
        </dialog>
      </section>
      <RailStory ta={ta} paused={paused} />
      <Postcards ta={ta} paused={paused} />
      <Highlights />
      <section id="contact" className="wrap signOff">
        <div>
          <span>Nanthish S · Erode, Tamil Nadu</span>
          <h2>{ta ? "பேசலாமா?" : "Next stop?"}</h2>
          <p>
            {ta
              ? "வேலை வாய்ப்பு, கல்லூரி நிகழ்ச்சி அல்லது புதிய யோசனை பற்றி எழுதுங்கள்."
              : "Tell me about a role, a campus event or an idea you’re working on."}
          </p>
          <a href="mailto:nanthishvaran17@gmail.com">
            nanthishvaran17@gmail.com
          </a>
        </div>
        <div>
          <a className="pill" href="/contact">
            <Mail size={18} />
            Contact me
          </a>
          <a href="/profile">
            Recruiter brief <ArrowUpRight size={16} />
          </a>
          <a href="/resume.pdf" download>
            <Download size={16} />
            Résumé
          </a>
          <a aria-label="LinkedIn" href={linkedin}>
            <Linkedin size={18} /> LinkedIn
          </a>
          <a aria-label="GitHub" href="https://github.com/nanthishvaran17">
            <Github size={18} /> GitHub
          </a>
        </div>
      </section>
    </main>
  );
}
