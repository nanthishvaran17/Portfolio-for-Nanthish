"use client";
import { useState, useEffect } from "react";
import {
  ArrowDown,
  ShieldCheck,
  CodeXml,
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
import { CareerArt } from "@/components/CareerPreview";
import Film from "@/components/Film";
import { DemoWindow } from "@/components/DemoWindow";
import { demos, askAbout } from "@/data/demos";
import { useHomeMotion } from "@/components/useHomeMotion";
import RailStory from "@/components/RailStory";
import Postcards from "@/components/Postcards";
import Valley from "@/components/Valley";
import { Highlights } from "@/components/Honors";
import { blogsData } from "@/data/portfolioData";
import { projects } from "@/data/projects";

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
  certifications: "/credentials#learning",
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
    [paused, pause] = useState(true);
  useHomeMotion(paused);
  const [signing, sign] = useState(false);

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
    if (!motion.matches && document.documentElement.dataset.lite !== "1")
      sign(true);
    const change = () =>
      pause(motion.matches || document.documentElement.dataset.lite === "1");
    change();
    motion.addEventListener("change", change);
    return () => {
      window.removeEventListener("hashchange", sync);
      motion.removeEventListener("change", change);
    };
  }, []);
  return (
    <main className="home landscape">
      <section
        className="valleyHero"
        data-paused={paused}
        data-signing={signing}
      >
        <Valley />
        <div className="welcome" lang={ta ? "ta" : "en"}>
          <div className="salute">
            <div>
              <ShieldCheck aria-hidden="true" />
              <span>
                {ta ? "சைபர் பாதுகாப்பு" : "Cybersecurity"}{" "}
                <strong>{ta ? "மாணவர்" : "Student"}</strong>
              </span>
            </div>
            <div>
              <CodeXml aria-hidden="true" />
              <span>
                {ta ? "மென்பொருள்" : "Full-Stack"}{" "}
                <strong>{ta ? "உருவாக்குநர்" : "Developer"}</strong>
              </span>
            </div>
          </div>
          <h1>
            <b className="nameReveal" onAnimationEnd={() => sign(false)}>
              Nanthish S<span>.</span>
            </b>
            <svg className="handName" viewBox="0 0 440 96" aria-hidden="true">
              <path
                pathLength="1"
                d="M9 80 Q31 -20 37 25 L52 77 Q67 6 84 11 M104 51 C90 29 66 80 84 76 Q99 71 105 45 Q94 100 129 46 L121 76 Q148 29 145 55 T161 69 Q192 1 177 22 T174 74 L195 58 M153 43 L202 39 M192 76 Q226 -6 210 19 L191 75 Q220 29 216 58 T235 66 Q249 29 238 60 T270 49 Q278 32 267 45 T268 65 Q266 81 252 73 L288 58 Q317 -6 303 17 L282 76 Q314 27 309 61 T335 62 M247 32 l2 -3 M409 21 C396 -3 331 29 369 43 S405 73 366 79 Q333 80 346 66 M416 74 l1 -1"
              />
            </svg>
            <svg className="inkStroke" viewBox="0 0 288 20" aria-hidden="true">
              <path d="M4 15 Q90 -1 282 9 Q196 8 137 17" pathLength="1" />
            </svg>
          </h1>
          <p>
            {ta
              ? "என் ஊர் தருமபுரி. Nandha LeetCode Tracker குழுவை வழிநடத்தினேன். கூலிக் கணக்கைத் தமிழில் சொல்லும் செயலியையும் உருவாக்கினேன்."
              : "I’m from Dharmapuri. I led the team behind Nandha LeetCode Tracker and built a wage ledger that speaks Tamil."}
          </p>
          <div className="valleyActions">
            <a className="pill" href="#projects">
              {ta ? "பணிகள்" : "See my work"}
              <ArrowDown size={17} />
            </a>
            <a className="quickResume" href="/resume.pdf" download>
              <Download size={16} aria-hidden />
              Resume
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
              onClick={() => {
                sign(false);
                pause(!paused);
              }}
            >
              {paused ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>
        </div>
      </section>
      <section
        className="proofRail"
        aria-label={ta ? "என் பணி" : "My work in numbers"}
      >
        <a href="https://github.com/nanthishvaran17/Leetcodeurl-s#overview">
          <b>1,500+</b>
          {ta ? "மாணவர்கள் · GitHub தரவு" : "Students reported on GitHub ↗"}
        </a>
        <a href="/projects#library">
          <b>{projects.length}</b>
          {ta ? "திட்டங்கள்" : "Projects"}
        </a>
        <a href="/credentials#innovation">
          <b>{ta ? "முதலிடம்" : "1st prize"}</b>
          {ta ? "கல்விக்கான AI" : "AI for Education"}
        </a>
        <a href="/credentials#smc">
          <b>6</b>
          {ta ? "IEEE நிகழ்வுகள்" : "IEEE events"}
        </a>
      </section>
      <div className="entryPair">
        <a className="briefEntry" href="/security">
          {ta ? "பாதுகாப்பு முடிவுகள்" : "Security decisions"}{" "}
          <ShieldCheck size={18} />
        </a>
        <a className="briefEntry" href="/desk">
          {ta ? "என் மேசையைப் பாருங்கள்" : "Explore my 3D desk"}{" "}
          <ArrowUpRight size={18} aria-hidden />
        </a>
        <a className="briefEntry" href="/profile#impact">
          {ta ? "30 விநாடிகளில் என் பணி" : "Hiring? See my work in 30 seconds"}
          <ArrowUpRight size={18} aria-hidden />
        </a>
      </div>
      <section id="projects" tabIndex={-1} className="wrap workGallery">
        <div className="spread">
          <h2>{ta ? "என் படைப்புகள்" : "Selected work"}</h2>
          <a href="/projects">
            {ta ? "அனைத்தும்" : "All projects"} ({projects.length}){" "}
            <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="designs">
          {[2, 0, 1].map((i, n) => {
            const { slug, id, repo, name } = demos[n];
            return (
              <article key={i} className="design" data-id={i}>
                <a
                  href={"#try-" + id}
                  aria-haspopup="dialog"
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
                  aria-label={"Try " + copy[i][0]}
                >
                  <span className="sequence">0{n + 1} / 03</span>
                  {i === 2 ? (
                    <div className="chartPrint">
                      <small>CONTEST REPORT / SAMPLE</small>
                      <b>
                        24 <em>of 30</em>
                      </b>
                      <span>Present · 1 pending</span>
                      <div>
                        {Array.from({ length: 30 }, (_, j) => (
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
                    {ta ? "முயன்று பாருங்கள்" : "Try demo"}
                  </span>
                </a>
                <a className="caseName" href={"/projects/" + slug}>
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
                <div className="workLinks">
                  <a href={"/projects/" + slug}>
                    {ta ? "விரிவாக" : "Case study"} <ArrowUpRight size={16} />
                  </a>
                  <a href={askAbout(name)}>
                    <Mail size={15} />
                    {ta ? "கேள்வி கேட்க" : "Ask about it"}
                  </a>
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
                  <a href={"https://github.com/nanthishvaran17/" + repo}>
                    <Github size={16} /> {ta ? "குறியீடு" : "View source"} ↗
                  </a>
                </details>
              </article>
            );
          })}
        </div>
        <a className="collectionStrip" href="/projects#collection">
          <span className="fan" aria-hidden="true">
            <i />
            <i />
            <i>N.</i>
          </span>
          <span>
            <b>{ta ? "என் தொகுப்பு" : "Explore my collection"}</b>
            <small>
              {ta
                ? "திட்டங்கள் மற்றும் கட்டுரைகள்"
                : projects.length +
                  " projects · " +
                  blogsData.length +
                  " articles"}
            </small>
          </span>
          <ArrowUpRight />
        </a>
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
      </section>
      <DemoWindow />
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
            Resume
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
