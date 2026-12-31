"use client";
import { useEffect, useState, useRef } from "react";
import {
  BookOpen,
  Stamp,
  Code2,
  Trophy,
  MessagesSquare,
  FileDown,
  Leaf,
  Volume2,
  VolumeX,
  ArrowRight,
  Star,
} from "lucide-react";
import { getAudioEnabled, setAudioEnabled, playKeyPress } from "@/utils/audio";
import { milestones, linkedin } from "@/data/milestones";
import Answers from "./Answers";
import "./desk.css";
const ids = ["work", "passport", "github", "awards", "ask", "kit"];
const icons = [Code2, Stamp, BookOpen, Trophy, MessagesSquare, FileDown];
const labels = [
  "How I build",
  "Passport",
  "GitHub",
  "Credentials",
  "Ask Nanthish",
  "Recruiter kit",
];
const tamil = [
  "என் திட்டங்கள்",
  "பயணச் சுவடுகள்",
  "GitHub",
  "சான்றுகள்",
  "கேளுங்கள்",
  "சுயவிவரம்",
];
const owner = "https://github.com/nanthishvaran17";
const paths = [
  [
    "Tracker",
    "Contest results",
    "FastAPI checks",
    "PostgreSQL",
    "A missing result could look like an absence.",
    "An unverified result stays pending until faculty can check it.",
    "தரவு கிடைக்காதபோது மாணவர் வரவில்லை என்று தோன்றலாம்.",
    "சரிபார்க்கும் வரை முடிவு நிலுவையில் இருக்கும்.",
    "contest-tracker",
  ],
  [
    "Nexus",
    "Android screen",
    "Role check",
    "Student report",
    "A mentor changes assignments.",
    "The app checks the current assignment before export and omits private notes.",
    "ஆசிரியருக்கான மாணவர் பட்டியல் மாறலாம்.",
    "அறிக்கை எடுக்கும்போது அனுமதி மீண்டும் சரிபார்க்கப்படும். தனிப்பட்ட குறிப்புகள் சேர்க்கப்படாது.",
    "cybertrack-nexus",
  ],
  [
    "Ledger",
    "Shift entry",
    "Local ledger",
    "Tamil audio",
    "An advance can make payday difficult to check.",
    "A worker can trace the deductions and hear the balance in Tamil.",
    "முன்பணம் பெற்றால் மீதிக் கூலியைக் கணக்கிடுவது சிரமம்.",
    "பிடித்தங்களைப் பார்த்து மீதிக் கூலியைத் தமிழில் கேட்கலாம்.",
    "mestri-ledger",
  ],
];
const stamps = [
  ["Home", "ஊர்", "Dharmapuri", "/?stop=1#ride"],
  ["Campus", "கல்லூரி", "Nandha · 2024", "/?stop=2#ride"],
  ["Robotics", "ரோபோ", "IoT", "/credentials#robotics"],
  ["First prize", "முதல் பரிசு", "Innovation Day", "/credentials#innovation"],
  ["Internship", "பயிற்சி", "NUX · 2026", "/credentials#nux"],
  ["Hackathon", "போட்டி", "SRMS · Shortlist", "/credentials#srms"],
  ["Leadership", "தலைமை", "IEEE SMC", "/credentials#smc"],
  ["Next", "அடுத்து", "2028 · Graduation goal", "/?stop=10#ride"],
];
type Feed = {
  updated: string;
  languages: string[];
  days: { date: string; count: number }[];
  repos: { name: string; date: string }[];
};
function Activity({ ta }: { ta: boolean }) {
  const [data, set] = useState<Feed | null>(),
    [refresh, update] = useState(0);
  useEffect(() => {
    const ctl = new AbortController();
    set(undefined);
    fetch("/api/activity", { signal: ctl.signal })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.json();
      })
      .then((d) => {
        if (!ctl.signal.aborted) set(d);
      })
      .catch(() => {
        if (!ctl.signal.aborted) set(null);
      });
    return () => ctl.abort();
  }, [refresh]);
  return (
    <>
      <a href={owner}>@nanthishvaran17 ↗</a>
      {data === undefined ? (
        <p role="status">{ta ? "பதிவுகள் வருகின்றன…" : "Checking GitHub…"}</p>
      ) : data === null ? (
        <>
          <p>
            {ta
              ? "தற்போது GitHub பதிவுகள் கிடைக்கவில்லை."
              : "GitHub activity is unavailable right now."}
          </p>
          <a href="/projects#library">
            {ta ? "திட்டங்கள்" : "Project library"} →
          </a>
        </>
      ) : (
        <>
          <p>
            {ta ? "புதுப்பித்த நேரம்" : "Updated"} ·{" "}
            {new Date(data.updated).toLocaleString(ta ? "ta-IN" : "en-IN")}
          </p>
          {data.days.length > 0 && (
            <>
              <div className="dayGrid">
                {data.days.map((d) => (
                  <span
                    key={d.date}
                    title={d.date + " · " + d.count}
                    style={{
                      opacity: d.count
                        ? Math.min(1, 0.44 + d.count * 0.14)
                        : 0.12,
                    }}
                  />
                ))}
              </div>
              <small>
                {data.days.reduce((n, d) => n + d.count, 0)}{" "}
                {ta
                  ? "பொது push நிகழ்வுகள் · 28 நாட்கள் · சமீபத்திய 100 நிகழ்வுகளுக்குள்"
                  : "public pushes in 28 days · sample of up to 100 recent events (UTC)"}
              </small>
            </>
          )}
          <p>{data.languages.join(" · ")}</p>
          {data.repos.map((r) => (
            <a className="repoLine" key={r.name} href={owner + "/" + r.name}>
              {r.name} <small>{r.date}</small>
            </a>
          ))}
        </>
      )}
      <button
        disabled={data === undefined}
        onClick={() => update((x) => x + 1)}
      >
        {ta ? "மீண்டும் பார்க்க" : "Refresh"}
      </button>
    </>
  );
}
export default function Desk() {
  const [ta, language] = useState(false),
    [pos, choose] = useState(0),
    [project, change] = useState(0),
    [quiet, reduce] = useState(false),
    [sound, audio] = useState(false),
    [secret, show] = useState(false);
  const start = useRef<number[]>([]);
  const t = (en: string, local: string) => (ta ? local : en);
  const names = ta ? tamil : labels;
  useEffect(() => {
    try {
      language(localStorage.getItem("story-language") === "ta");
      reduce(localStorage.getItem("lite") === "1");
    } catch {}
    audio(getAudioEnabled());
    const sync = () => choose(Math.max(ids.indexOf(location.hash.slice(1)), 0));
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  function open(i: number) {
    choose(i);
    playKeyPress();
    history.replaceState(history.state, "", "#" + ids[i]);
  }
  function save(key: string, value: string) {
    try {
      localStorage.setItem(key, value);
    } catch {}
  }
  const row = paths[project];
  return (
    <main className="atelier wrap" lang={ta ? "ta" : "en"}>
      <div className="deskHead">
        <div>
          <span className="kicker">Nanthish S · 2024 — 2028</span>
          <h1>{t("On my desk.", "என் மேசை.")}</h1>
        </div>
        <div className="choices">
          <button
            onClick={() => {
              language(!ta);
              save("story-language", ta ? "en" : "ta");
            }}
          >
            {ta ? "English" : "தமிழ்"}
          </button>
          <button
            aria-pressed={quiet}
            onClick={() => {
              reduce(!quiet);
              document.documentElement.dataset.lite = quiet ? "0" : "1";
              save("lite", quiet ? "0" : "1");
            }}
          >
            <Leaf size={16} />
            {t("Low power", "மின் சேமிப்பு")}
          </button>
          <button
            aria-pressed={sound}
            onClick={() => {
              setAudioEnabled(!sound);
              audio(!sound);
              playKeyPress();
            }}
          >
            {sound ? <Volume2 size={16} /> : <VolumeX size={16} />}
            {sound ? t("Sound on", "ஒலி உண்டு") : t("Sound off", "ஒலி இல்லை")}
          </button>
        </div>
      </div>
      <p>
        {t(
          "Pick an object or swipe across the desk.",
          "ஒரு பொருளைத் தொடுங்கள் அல்லது மேசையில் பக்கவாட்டில் நகர்த்துங்கள்.",
        )}
      </p>
      <div className="deskLayout">
        <div
          className="room"
          onTouchStart={(e) => {
            start.current = [e.touches[0].clientX, e.touches[0].clientY];
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - start.current[0],
              dy = e.changedTouches[0].clientY - start.current[1];
            if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
              open((pos + (dx < 0 ? 1 : 5)) % 6);
          }}
          onPointerMove={(e) => {
            if (e.pointerType !== "mouse" || quiet) return;
            const el = e.currentTarget,
              r = el.getBoundingClientRect();
            el.style.setProperty(
              "--yaw",
              ((e.clientX - r.left) / r.width - 0.5) * 9 + "deg",
            );
          }}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--yaw")}
        >
          <div className="windowView" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
          <button
            className="secret"
            aria-label={t("Find a hidden note", "மறைந்த குறிப்பு")}
            aria-expanded={secret}
            onClick={() => {
              show(!secret);
              playKeyPress();
            }}
          >
            <Star fill="#ffdf84" color="#fff4be" />
          </button>
          {secret && (
            <aside>
              {t(
                "My favourite test for a screen is whether someone back home could use it in Tamil.",
                "என் ஊரில் ஒருவர் இந்தத் திரையைத் தமிழில் பயன்படுத்த முடியுமா என்பதே எனக்குப் பிடித்த சோதனை.",
              )}
            </aside>
          )}
          <div className="table3d">
            {icons.map((Icon, i) => (
              <button
                key={ids[i]}
                className={"prop prop" + i}
                aria-pressed={pos === i}
                onClick={() => open(i)}
              >
                <span aria-hidden="true">
                  <Icon />
                  <i />
                </span>
                <b>{names[i]}</b>
              </button>
            ))}
          </div>
        </div>
        <section className="deskPanel" aria-label={t("Desk details", "விவரம்")}>
          <div className="panelHead">
            <h2 aria-live="polite">{names[pos]}</h2>
            <button
              aria-label={t("Next object", "அடுத்த பொருள்")}
              onClick={() => open((pos + 1) % 6)}
            >
              <ArrowRight size={18} />
            </button>
          </div>
          <div className="deskBody" key={pos}>
            {pos === 0 && (
              <>
                <div className="choices">
                  {paths.map(([label], i) => (
                    <button
                      key={label}
                      aria-pressed={project === i}
                      onClick={() => {
                        change(i);
                        playKeyPress();
                      }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="pipeline" key={project}>
                  {row.slice(1, 4).map((step, i) => (
                    <span key={step}>
                      {ta
                        ? [
                            ["போட்டி முடிவு", "FastAPI சோதனை", "PostgreSQL"],
                            ["Android திரை", "அனுமதி", "அறிக்கை"],
                            ["வருகை", "கணக்கு", "தமிழ் ஒலி"],
                          ][project][i]
                        : step}
                    </span>
                  ))}
                </div>
                <strong>{t("The problem", "சிக்கல்")}</strong>
                <p>{t(row[4], row[6])}</p>
                <strong>{t("What changed", "மாற்றம்")}</strong>
                <p>{t(row[5], row[7])}</p>
                <a href={"/projects/" + row[8]}>
                  {t("Read the case study", "விரிவாகப் படிக்க")} →
                </a>
              </>
            )}
            {pos === 1 && (
              <>
                <div className="stamps">
                  {stamps.map(([en, local, place, url]) => (
                    <a href={url} key={en}>
                      {t(en, local)}
                      <small>{place}</small>
                    </a>
                  ))}
                </div>
                <a href="/#ride">
                  {t(
                    "Ride through ten chapters",
                    "பத்து அத்தியாயங்களில் என் பயணம்",
                  )}{" "}
                  →
                </a>
              </>
            )}
            {pos === 2 && <Activity ta={ta} />}
            {pos === 3 && (
              <>
                <p>
                  {t(
                    "Course records and awards. Open a record for details or use an issuer link to check an ID.",
                    "பரிசுகள் மற்றும் பயிற்சிப் பதிவுகள். விவரங்கள் அல்லது சான்றிதழ் எண்ணைப் பார்க்கலாம்.",
                  )}
                </p>
                <div className="certWall">
                  {milestones
                    .filter((m) => ["Awards", "Learning"].includes(m.group))
                    .map((m) => (
                      <div key={m.id}>
                        <small>{m.issuer}</small>
                        <a href={"/credentials#" + m.id}>{m.title} ↗</a>
                        {m.code && <code>{m.code}</code>}
                        {m.code && (m.id === "python" || m.id === "excel") && (
                          <a
                            href={
                              (m.id === "python"
                                ? "https://courses.cognitiveclass.ai/certificates/"
                                : "https://www.coursera.org/verify/") + m.code
                            }
                          >
                            {t("Check ID", "சரிபார்")} ↗
                          </a>
                        )}
                      </div>
                    ))}
                </div>
                <a href={linkedin}>
                  {t("LinkedIn profile", "LinkedIn பக்கம்")} ↗
                </a>
              </>
            )}
            {pos === 4 && <Answers ta={ta} />}
            {pos === 5 && (
              <>
                <p>
                  {t(
                    "My résumé, project notes, team contributions and achievements in one PDF.",
                    "என் சுயவிவரம், திட்டங்கள், குழுப் பங்களிப்பு, சாதனைகள் அனைத்தும் ஒரே ஆங்கில PDF கோப்பில்.",
                  )}
                </p>
                <a className="kitLink" download href="/nanthish-kit.pdf">
                  <FileDown />
                  {t("Download recruiter kit", "பதிவிறக்கம்")} ↓
                </a>
                <a href="/profile#impact">
                  {t("30-second brief", "30 விநாடிகளில்")} →
                </a>
                <a href="/profile#meeting">
                  {t("Plan a call", "சந்திப்பைத் திட்டமிடுங்கள்")} →
                </a>
                <a href="/contact">{t("Contact me", "தொடர்பு கொள்ள")} →</a>
              </>
            )}
          </div>
        </section>
      </div>
      <blockquote>
        {t(
          "I started by solving problems around me. I’m still building, still learning, and just getting started.",
          "என்னைச் சுற்றியுள்ள சிக்கல்களுக்குத் தீர்வு தேடத் தொடங்கினேன். இன்றும் உருவாக்குகிறேன், கற்றுக்கொள்கிறேன். இது தொடக்கம்தான்.",
        )}
        <cite>Nanthish S</cite>
      </blockquote>
    </main>
  );
}
