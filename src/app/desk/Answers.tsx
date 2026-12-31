import { tamilProject } from "@/data/tamil";
import { useState, useRef } from "react";
import { projects } from "@/data/projects";
import { milestones } from "@/data/milestones";

const notes = [
  [
    "who about education studying college degree graduation erode hometown dharmapuri படிப்பு கல்லூரி ஊர் யார் அறிமுகம்",
    "I’m a third-year Cyber Security student at Nandha Engineering College in Erode, graduating in 2028. I grew up in Dharmapuri.",
    "தருமபுரியில் வளர்ந்தேன். ஈரோடு நந்தா பொறியியல் கல்லூரியில் சைபர் பாதுகாப்புப் பிரிவில் மூன்றாம் ஆண்டு படிக்கிறேன். 2028-ல் பட்டப்படிப்பை முடிக்க உள்ளேன்.",
    "/journey",
  ],
  [
    "tracker leetcode nlt students users scale lead architecture attendance மாணவர்கள் குழு வருகை",
    "I led the three-person Nandha LeetCode Tracker team and designed the verification flow. Our repository reports 1,500+ active students across at least eight departments.",
    "மூவர் கொண்ட Nandha LeetCode Tracker குழுவை வழிநடத்தி வருகை சரிபார்ப்பை வடிவமைத்தேன். எங்கள் GitHub பதிவின்படி எட்டு அல்லது அதற்கு மேற்பட்ட துறைகளில் 1,500-க்கும் மேற்பட்ட மாணவர்கள் பயன்படுத்துகிறார்கள்.",
    "https://github.com/nanthishvaran17/Leetcodeurl-s#overview",
  ],
  [
    "award awards won win prize innovation day achievement career advisor விருது பரிசு வெற்றி வென்றீர்கள்",
    "Our Career & Education Advisor won first prize in AI for Education at Innovation Day 2026.",
    "Innovation Day 2026-ல் கல்விக்கான AI பிரிவில் எங்கள் வழிகாட்டி முதல் பரிசை வென்றது.",
    "/credentials#innovation",
  ],
  [
    "experience internship network linux nux coimbatore பயிற்சி அனுபவம்",
    "I practised network security with Linux tools at NUX Software Solutions, Coimbatore, in June and July 2026.",
    "2026 ஜூன், ஜூலை மாதங்களில் கோயம்புத்தூர் NUX Software Solutions நிறுவனத்தில் Linux கருவிகளைக் கொண்டு வலையமைப்புப் பாதுகாப்பு பயின்றேன்.",
    "/credentials#nux",
  ],
  [
    "leadership ieee events chair chapter workshops தலைமை நிகழ்வுகள்",
    "As IEEE SMC student chapter chair, I helped organise six events with volunteers and faculty.",
    "IEEE SMC மாணவர் கிளைத் தலைவராக ஆசிரியர்கள் மற்றும் மாணவர்களுடன் ஆறு நிகழ்வுகளை நடத்த உதவினேன்.",
    "/credentials#smc",
  ],
  [
    "hire hiring resume contact email reach cv recruiter தொடர்பு வேலை",
    "For internship enquiries, email nanthishvaran17@gmail.com. My profile includes a meeting planner for India, the UAE and the US.",
    "பயிற்சி வாய்ப்புகளுக்கு nanthishvaran17@gmail.com முகவரியில் தொடர்புகொள்ளலாம். சந்திப்பு நேரத்தையும் தேர்வு செய்யலாம்.",
    "/profile#meeting",
  ],
  [
    "projects built build work portfolio திட்டங்கள் படைப்புகள்",
    "Explore all " +
      projects.length +
      " projects, including education, mobile, security and IoT work.",
    "கல்வி, கைப்பேசி, பாதுகாப்பு உள்ளிட்ட " +
      projects.length +
      " திட்டங்களைப் பாருங்கள்.",
    "/projects#library",
  ],
  [
    "skills tools stack languages programming python react திறன்கள் கருவிகள்",
    "I use Python, Java, TypeScript and SQL. My projects include React, FastAPI, PostgreSQL and Android.",
    "Python, Java, TypeScript, SQL ஆகியவற்றுடன் React, FastAPI, PostgreSQL மற்றும் Android பயன்படுத்துகிறேன்.",
    "/studio#skills",
  ],
  [
    "certificates certifications courses credentials சான்றிதழ்கள்",
    "My coursework includes HarvardX cybersecurity, IBM Python and NPTEL network security.",
    "HarvardX சைபர் பாதுகாப்பு, IBM Python, NPTEL வலையமைப்புப் பாதுகாப்பு ஆகியவற்றைக் கற்றேன்.",
    "/credentials#learning",
  ],
  ...projects.map(([, name, , desc, stack], i) => [
    name +
      " " +
      tamilProject(name) +
      " " +
      stack +
      (i === 2
        ? " tamil wages salary கூலி சம்பளம்"
        : i === 1
          ? " mentor privacy access குறிப்புகள்"
          : ""),
    name + " — " + desc,
    name + " · " + (tamilProject(name) || stack),
    "/projects?find=" + encodeURIComponent(name) + "#library",
  ]),
  ...milestones.map((m) => [
    m.title + " " + m.issuer,
    m.note,
    [m.title, m.issuer, m.date].filter(Boolean).join(" · "),
    "/credentials#" + m.id,
  ]),
];
// Rank known passages by inverse document frequency. Only authored responses can be returned.
function terms(s: string) {
  return new Set(
    s
      .toLowerCase()
      .match(new RegExp("[\\p{L}\\p{M}\\d]+", "gu"))
      ?.filter(
        (t) =>
          t.length > 1 &&
          ![
            "the",
            "his",
            "did",
            "you",
            "do",
            "what",
            "is",
            "your",
            "in",
            "how",
            "about",
            "of",
            "are",
            "for",
            "to",
            "and",
            "can",
            "he",
            "team",
            "nanthish",
            "my",
          ].includes(t),
      ),
  );
}
const corpus = notes.map((n) => terms(n[0]));
function answer(q: string) {
  const words = Array.from(terms(q));
  const scores = corpus.map((set) =>
    words.reduce(
      (sum, w) =>
        sum +
        (set.has(w)
          ? Math.log(1 + corpus.length / corpus.filter((d) => d.has(w)).length)
          : 0),
      0,
    ),
  );
  const best = Math.max(...scores);
  return best ? notes[scores.indexOf(best)] : undefined;
}
type LocalSession = {
  prompt: (text: string, options: { signal: AbortSignal }) => Promise<string>;
  destroy: () => void;
};
type LocalModel = {
  availability: () => Promise<string>;
  create: (options: { signal: AbortSignal }) => Promise<LocalSession>;
};
export default function Answers({ ta }: { ta: boolean }) {
  const [query, set] = useState(""),
    [asked, ask] = useState("");
  const [selected, select] = useState<number | null>(null);
  const [pending, wait] = useState(false);
  const seq = useRef(0);
  const hit = selected === null ? answer(asked) : notes[selected];
  async function submit(question: string) {
    const token = ++seq.current;
    ask(question);
    select(null);
    wait(false);
    const model = (window as Window & { LanguageModel?: LocalModel })
      .LanguageModel;
    if (!question || !model || ta || answer(question)) return;
    wait(true);
    let session: LocalSession | undefined;
    try {
      if ((await model.availability()) !== "available") return;
      const signal = AbortSignal.timeout(7500);
      session = await model.create({ signal });
      const result = await session.prompt(
        "Select the single topic answering the question. Return its integer index only, or -1 for unrelated or unanswerable questions. Topics: " +
          notes
            .map(([key], i) => i + " " + key.split(" ").slice(0, 7).join(" "))
            .join("\n") +
          "\nQuestion: " +
          JSON.stringify(question),
        { signal },
      );
      const i = Number(result.trim());
      if (seq.current === token && /^\d+$/.test(result.trim()) && notes[i])
        select(i);
    } catch {
      /* On-device inference is optional. */
    } finally {
      session?.destroy();
      if (seq.current === token) wait(false);
    }
  }
  return (
    <>
      <p>
        {ta
          ? "என் பதிவுகளிலிருந்து பதில் தேடலாம். கேள்விகள் இந்தச் சாதனத்திலேயே இருக்கும்."
          : "Search my published answers. Questions stay on this device."}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void submit(query.trim());
        }}
      >
        <input
          required
          maxLength={180}
          aria-label={ta ? "கேள்வி" : "Question"}
          placeholder={
            ta ? "என்ன பரிசு வென்றீர்கள்?" : "What did your team win?"
          }
          value={query}
          onChange={(e) => set(e.target.value)}
        />
        <button>{ta ? "கேள்" : "Ask"}</button>
      </form>
      <div className="choices">
        {(ta
          ? ["குழு", "பரிசு", "பயிற்சி", "தொடர்பு"]
          : ["Tracker", "Awards", "Internship", "Contact"]
        ).map((q) => (
          <button
            key={q}
            onClick={() => {
              set(q);
              void submit(q);
            }}
          >
            {q}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {pending ? (
          <p>Matching topics on this device…</p>
        ) : (
          asked &&
          (hit ? (
            <>
              <p>{hit[ta ? 2 : 1]}</p>
              <a href={hit[3]}>{ta ? "ஆதாரம்" : "See source"} ↗</a>
            </>
          ) : (
            <a href="/contact">
              {ta
                ? "பதில் கிடைக்கவில்லை. என்னிடம் கேளுங்கள்."
                : "I don’t have a published answer. Ask me directly."}{" "}
              ↗
            </a>
          ))
        )}
      </div>
    </>
  );
}
