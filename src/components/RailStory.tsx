import { memo, useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Link2,
  Pause,
  Play,
  ArrowUpRight,
  TrainFront,
  ChevronDown,
} from "lucide-react";

const chapters = [
  [
    "Home",
    "Where I started",
    "I grew up in Dharmapuri. When I design a screen, I picture someone back home using it on a phone, in Tamil.",
    "தொடக்கம்",
    "என் ஊர்",
    "தருமபுரியில் வளர்ந்தேன். ஒரு செயலியை வடிவமைக்கும்போது என் ஊரில் ஒருவர் அதைத் தமிழில் எப்படிப் பயன்படுத்துவார் என்று யோசிப்பேன்.",
    "/journey",
  ],
  [
    "Campus",
    "A new start in 2024",
    "At Nandha Engineering College, I chose Computer Science and Engineering with a specialisation in Cyber Security.",
    "கல்லூரி",
    "2024 · புதிய தொடக்கம்",
    "நந்தா பொறியியல் கல்லூரியில் சைபர் பாதுகாப்பைச் சிறப்புப் பிரிவாகத் தேர்ந்தெடுத்தேன்.",
    "/profile",
  ],
  [
    "Robotics",
    "When code started moving",
    "At a two-day IoT workshop, I built and presented an autonomous robotic car. The result of my code was right there on the floor.",
    "ரோபோ",
    "நகரத் தொடங்கிய குறியீடு",
    "இரண்டு நாள் IoT பயிற்சியில் தானாக இயங்கும் சிறிய காரை உருவாக்கிக் காட்சிப்படுத்தினேன்.",
    "/credentials#robotics",
  ],
  [
    "Ideas",
    "What comes after a recommendation?",
    "Our team paired career suggestions with aptitude tests and a scholarship search so students could take the next step.",
    "யோசனை",
    "அடுத்து என்ன படிக்கலாம்?",
    "மாணவர்கள் தங்கள் திறன்களைச் சோதித்து உதவித்தொகை தேடுவதற்கும் சேர்த்து ஒரு வழிகாட்டியை உருவாக்கினோம்.",
    "/projects/career-advisory",
  ],
  [
    "First prize",
    "Innovation Day 2026",
    "Our career advisor won first prize in AI for Education. The part I’m proudest of is giving students a way to explore how to afford their studies.",
    "வெற்றி",
    "புதுமை நாள் 2026",
    "கல்விக்கான AI பிரிவில் எங்கள் வழிகாட்டி முதல் பரிசு பெற்றது. மாணவர்களின் கல்விச் செலவுக்கு உதவும் வழிகளையும் அதில் சேர்த்தோம்.",
    "/credentials#innovation",
  ],
  [
    "Training",
    "Inside a network lab",
    "During my internship at NUX Software Solutions in Coimbatore, I worked with Linux tools and practised network security in a lab.",
    "பயிற்சி",
    "இணையப் பாதுகாப்புப் பயிற்சி",
    "கோயம்புத்தூர் NUX Software Solutions நிறுவனத்தில் Linux கருவிகளையும் வலையமைப்புப் பாதுகாப்பையும் பயிற்சி செய்தேன்.",
    "/credentials#nux",
  ],
  [
    "IEEE",
    "Organising six events",
    "As IEEE SMC student chapter chair, I worked with faculty and student volunteers to run six events, including hands-on workshops.",
    "IEEE",
    "ஆறு நிகழ்ச்சிகள்",
    "IEEE SMC மாணவர் கிளைத் தலைவராக, ஆசிரியர்கள் மற்றும் மாணவர்களுடன் இணைந்து ஆறு நிகழ்ச்சிகளை நடத்த உதவினேன்.",
    "/credentials#smc",
  ],
  [
    "Tracker",
    "A missing result isn’t an absence",
    "I led the three-person team behind Nandha LeetCode Tracker. We kept a pending state so a slow response wouldn’t cost a student attendance.",
    "வருகை",
    "தாமதமான முடிவு",
    "மூவர் குழுவை வழிநடத்தி Nandha LeetCode Tracker உருவாக்கினேன். முடிவு தாமதமானால் வருகையை உறுதி செய்யும் வரை காத்திருக்கிறோம்.",
    "/projects/contest-tracker",
  ],
  [
    "Fields",
    "A week’s pay, spoken in Tamil",
    "I built Mestri Ledger so construction crews can hear how much they’re owed after advances and payments, in their own language.",
    "வயல்கள்",
    "தமிழில் கூலிக் கணக்கு",
    "முன்பணம் போக மீதமுள்ள வாரக் கூலியைத் தமிழில் கேட்டறிய மேஸ்திரி லெட்ஜரை உருவாக்கினேன்.",
    "/projects/mestri-ledger",
  ],
  [
    "Next stop",
    "Looking ahead to 2028",
    "I’m working towards graduation. I’d like to bring my experience with cybersecurity and full-stack development to an engineering team.",
    "அடுத்து",
    "2028 நோக்கி",
    "பட்டப்படிப்பை முடிக்கும் முன், சைபர் பாதுகாப்பு மற்றும் மென்பொருள் உருவாக்கத்தில் கற்றதை ஒரு பொறியியல் குழுவுடன் பயன்படுத்த விரும்புகிறேன்.",
    "/contact",
  ],
] as const;

const distance = 500;
const duration = 360_000;
const leg = distance / chapters.length;
const list = (n: number) => Array.from({ length: n }, (_, i) => i);
const Panorama = memo(function Panorama() {
  return (
    <svg
      viewBox="0 0 900 350"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="rSky" x2="0" y2="1">
          <stop stopColor="#84cfeb" />
          <stop offset=".52" stopColor="#fff2c8" />
        </linearGradient>
        <linearGradient id="rice" x2=".2" y2="1">
          <stop stopColor="#ebcb5c" />
          <stop offset="1" stopColor="#669746" />
        </linearGradient>
        <g id="rHouse">
          <path fill="#ffedbb" d="M0 0h99v55H0z" />
          <path fill="#da9e64" d="M0 0h99v9H0z" />
          <path fill="#bd5132" d="M-9 1l19-31h81l17 31z" />
          <path
            stroke="#e57949"
            strokeWidth="3"
            d="M0-6h100M5-14h91M10-22h80"
          />
          <path
            fill="#205365"
            d="M10 19h17v16H10zm29 0h22v36H39zm33 0h17v16H72z"
          />
        </g>
        <g id="rTree">
          <path d="M0 0Q20-60 0-100Q12-50-7 0Z" fill="#754534" />
          {list(8).map((i) => (
            <path
              key={i}
              transform={`translate(0 -97) rotate(${i * 41 - 120})`}
              fill={i % 2 ? "#206857" : "#368554"}
              d="M0 0Q24-34 49 4Q34-8 29-5L25-10L25-5Q12-9 0 0"
            />
          ))}
        </g>
        <g id="worker">
          <path
            stroke="#753d27"
            strokeWidth="6"
            strokeLinecap="round"
            d="M-5-22L-8 0m13-22L12 0M-9-47l-9 19m25-20 14 16"
          />
          <path fill="#fff5d6" d="M-10-34H9l5 20-27 1Z" />
          <path
            d="M-13-43l4-11h16l8 11-7 4 2 10h-21l2-11Z"
            fill="currentColor"
          />
          <circle cy="-60" r="8" fill="#87442a" />
          <path fill="#ffbd54" d="M-12-61q2-18 22-6v6l-6-4-13 6-2 11Z" />
          <path stroke="#774623" strokeWidth="3" d="M22 1l-3-69" />
          <path fill="#3c4642" d="M18-65l14 4-1 6-13-5Z" />
        </g>
        <g id="paddy">
          <path
            d="M0 0q-8-12-13-13l11 5-4-14 7 15 8-16-4 16 11-9L5 0Z"
            fill="#356d42"
          />
        </g>
        <g id="rCampus">
          <path fill="#fff1d7" d="M-171 0v-84H171V0Z" />
          <path
            stroke="#a9553b"
            strokeWidth="6"
            d="M-180-83H180M-176-7h352M-175-48h350"
          />
          {list(16).map((i) => (
            <path
              key={i}
              transform={`translate(${i * 21 - 164} -75)`}
              fill="#365d72"
              d="M0 0h12v20H0zm0 37h12v20H0z"
            />
          ))}
          <path fill="#c66140" d="M-69 0v-106l69-29 69 29V0Z" />
          <path fill="#fff3cd" d="M-52 0v-65H52V0Z" />
          <path fill="#275267" d="M-25 0v-27a25 25 0 0 1 50 0V0Z" />
          <text
            y="-93"
            fill="white"
            fontSize="17"
            textAnchor="middle"
            fontWeight="800"
          >
            NANDHA
          </text>
          <text
            y="-75"
            fill="white"
            fontSize="10"
            textAnchor="middle"
            fontWeight="700"
          >
            ENGINEERING COLLEGE
          </text>
        </g>
        <linearGradient id="rDusk" x2="0" y2="1">
          <stop stopColor="#142654" />
          <stop offset=".48" stopColor="#ae7797" />
        </linearGradient>
        <g id="rBlock">
          <path d="M-90 0v-86h180V0Z" fill="#22627a" />
          <path d="M-99-86h198" stroke="#fbca76" strokeWidth="9" />
          {list(4).map((row) => (
            <path
              key={row}
              d={`M-80 ${-72 + row * 19}h163`}
              stroke={row % 2 ? "#9dd9db" : "#ffe5a2"}
              strokeWidth="10"
              strokeDasharray="12 7"
            />
          ))}
        </g>
        <g id="rMill">
          <path d="M-5 0L-1-106h2L5 0" fill="#ffedcf" />
          <g transform="translate(0 -105)">
            <g className="windWheel">
              {[0, 120, 240].map((a) => (
                <path
                  key={a}
                  transform={`rotate(${a})`}
                  d="M0 0Q-12-12 0-53L3-7Z"
                  fill="#fff4db"
                  stroke="#bb8b80"
                />
              ))}
            </g>
            <circle r="4" fill="#c15634" />
          </g>
        </g>
        <g id="rHall">
          <path d="M-130 0v-81h260V0Z" fill="#ffdeab" />
          <path d="M-139-81l139-43 139 43Z" fill="#ba492b" />
          <path
            d="M-115-39h236"
            stroke="#215068"
            strokeWidth="64"
            strokeDasharray="20 16"
          />
          <path d="M-133-7h266" stroke="#954128" strokeWidth="13" />
        </g>
        <g id="rAntenna" fill="none" stroke="#204565" strokeWidth="4">
          <path d="M-24 0L0-127 24 0M-18-25l30-30-20-25 12-17M17-25l-30-30 20-25-12-17" />
          <circle cy="-127" r="5" fill="#ff7448" />
          <path
            d="M-14-141q-12 14 0 28M14-141q12 14 0 28M-24-151q-21 24 0 48M24-151q21 24 0 48"
            stroke="#fff5c3"
          />
        </g>
        <g id="rCup" fill="#ffca4d" stroke="#a44b23" strokeWidth="2">
          <path d="M-19-54h38q0 28-15 32v12h10v7h-28v-7h10v-12q-15-4-15-32Z" />
          <path
            fill="none"
            stroke="#ffcf42"
            strokeWidth="5"
            d="M-19-49h-9q0 17 16 19M19-49h9q0 17-16 19"
          />
        </g>
        <g id="rTown">
          {list(30).map((i) => (
            <g key={i} transform={`translate(${i * 150} 178)`}>
              <circle cy="-9" r="24" fill="#377959" />
              <circle cx="23" cy="-4" r="19" fill="#246961" />
              <use
                href="#rTree"
                transform={`translate(58 3) scale(${i % 3 === 1 ? 0.68 : 1})`}
              />
            </g>
          ))}
          <use href="#rHouse" x="5" y="128" />
          <use href="#rHouse" x="278" y="128" />
          <use href="#rHouse" transform="translate(91 110) scale(1.35)" />
          <use href="#rTree" transform="translate(72 183) scale(1.2)" />
          <use href="#rCampus" x="603" y="180" />
          <use href="#rAntenna" x="955" y="181" />
          <use href="#rBlock" x="1120" y="180" />
          <use href="#rMill" x="1390" y="182" />
          <use href="#rHouse" x="1480" y="129" />
          <use href="#rMill" transform="translate(1670 181) scale(.7)" />
          <use href="#rHall" x="1950" y="181" />
          <use href="#rCup" x="1950" y="70" />
          <use href="#rBlock" transform="translate(2310 181) scale(.8 1.2)" />
          <use href="#rBlock" transform="translate(2462 181) scale(.8 1.65)" />
          <use href="#rHall" x="2840" y="181" />
          <use href="#rAntenna" x="3030" y="182" />
          <use href="#rCampus" transform="translate(3300 180) scale(.85)" />
          <g transform="translate(3740 126)">
            <path fill="#b85834" d="M-91 52V0H92v52" />
            <path fill="#eab754" d="M-108 2Q0-112 110 2Z" />
            <path fill="#533e39" d="M-28 54V22q28-27 56 0v32" />
          </g>
          <use href="#rMill" x="4100" y="180" />
          <use href="#rMill" x="4280" y="180" />
        </g>
        <g id="rMeadow">
          {list(80).map((i) => (
            <g key={i} transform={`translate(${i * 87} 0)`}>
              <path d="M0 349l69-103" stroke="#f1da73" strokeWidth="5" />
              <use href="#paddy" x="45" y="342" />
              <use href="#paddy" transform="translate(72 278) scale(.65)" />
            </g>
          ))}
          {[82, 5530, 5630, 6080].map((x, i) => (
            <g
              key={x}
              transform={`translate(${x} 310) scale(${i % 2 ? -0.88 : 1} 1)`}
              color={i % 2 ? "#a83829" : "#177790"}
            >
              <use href="#worker" />
            </g>
          ))}
        </g>
      </defs>
      <path fill="url(#rSky)" d="M0 0h900v350H0z" />
      <path className="duskSky" fill="url(#rDusk)" d="M0 0h900v350H0z" />
      <g className="duskSky" fill="#fff">
        {list(43).map((i) => (
          <circle
            key={i}
            cx={(i * 113) % 900}
            cy={8 + ((i * 37) % 85)}
            r={i % 3 === 0 ? 1.6 : 1}
          />
        ))}
      </g>
      <circle className="railSun" cx="535" cy="69" r="38" fill="#fff9da" />
      <g className="backRange">
        {list(6).map((i) => (
          <g key={i} transform={`translate(${i * 450} 0)`}>
            <path
              d="M0 155L90 86l29 17 76-42 48 27 35-8 172 75v51H0Z"
              fill="#86a8a4"
            />
            <path
              d="M0 132l89 23 90-35 54 16 139-44 78 40v74H0Z"
              fill="#508e80"
            />
            <path d="M40 46q34-30 65-10 24-6 46 10Z" fill="#fff" opacity=".7" />
            <path
              d="M266 42q8-3 13 5 5-10 14-8m6 19q6-3 10 3 5-8 10-6"
              fill="none"
              stroke="#315275"
              strokeWidth="2"
            />
          </g>
        ))}
      </g>
      <path fill="#94b553" d="M0 163h900v187H0z" />
      <g className="rVillage">
        <use href="#rTown" x="-4500" />
        <use href="#rTown" />
        <use href="#rTown" x="4500" />
      </g>
      <path fill="#624b44" d="M0 231h900v13H0z" />
      <path className="blueHour" fill="#152054" d="M0 0h900v350H0z" />
      <g className="rExpress">
        {list(10).map((i) => (
          <g transform={`translate(${584 - (i + 1) * 158} 187)`} key={i}>
            <rect width="156" height="41" rx="5" fill="#fff4cf" />
            <path fill="#e85526" d="M0 3h156v4H0zm0 27h156v10H0z" />
            <path fill="#153953" d="M6 40h140v5H6zM4 10h11v26H4Z" />
            {list(9).map((j) => (
              <rect
                key={j}
                x={21 + j * 15}
                y="11"
                width="11"
                height="13"
                rx="2"
                className="coachGlass"
                fill="#154464"
              />
            ))}
          </g>
        ))}
        <path fill="#df4621" d="M584 228v-41h66q27 0 58 41Z" />
        <path fill="#19374c" d="M623 194h44l14 13h-58zM584 227h122v5H584Z" />
        <path fill="#ffe5a9" d="M584 212H690l6 7H584Z" />
        <path
          className="duskSky"
          fill="#ffffbf"
          fillOpacity=".36"
          d="M692 220l141-19v30Z"
        />
        <circle fill="white" cx="695" cy="220" r="5" />
      </g>
      <path fill="url(#rice)" d="M0 242h900v108H0z" />
      <g className="rFields">
        <use href="#rMeadow" />
        <use href="#rMeadow" x="6960" />
        <path className="blueHour" fill="#152054" d="M0 242h7900v108H0z" />
        {[...chapters, ...chapters.slice(0, 1)].map(([place, , , tamil], i) => (
          <g key={i} transform={`translate(${525 + i * 696} 254)`}>
            <path stroke="#374439" strokeWidth="5" d="M-61 0v78M61 0v78" />
            <rect
              x="-72"
              y="-9"
              width="144"
              height="45"
              rx="3"
              fill="#ffd551"
              stroke="#493a27"
              strokeWidth="3"
            />
            <text
              textAnchor="middle"
              fill="#323125"
              fontSize="13"
              fontWeight="bold"
              y="8"
            >
              {tamil}
            </text>
            <text
              textAnchor="middle"
              fill="#323125"
              fontSize="15"
              fontWeight="800"
              y="26"
            >
              {place.toUpperCase()}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
});

export default function RailStory({
  ta,
  paused,
}: {
  ta: boolean;
  paused: boolean;
}) {
  const box = useRef<HTMLElement>(null);
  const elapsed = useRef(0);
  const [km, setKm] = useState(0);
  const [requested, setRequested] = useState(false);
  const [visible, show] = useState(false);
  const [ticket, setTicket] = useState("");
  const [manual, setManual] = useState("");
  const linked = useRef(false);
  const active = visible && requested;
  const index = Math.floor(km / leg);
  const chapter = chapters[index];
  const lang = ta ? 3 : 0;
  function draw(time: number) {
    // Slow down at each station without changing the six-minute loop.
    elapsed.current = time % duration;
    const phase = elapsed.current / duration;
    const wave = 2 * Math.PI * chapters.length;
    const p = phase - (0.52 * Math.sin(wave * phase)) / wave;
    const angle = 2 * Math.PI * p;
    const root = box.current!;
    const put = (key: string, value: number) =>
      root.style.setProperty("--" + key, value.toFixed(2) + "px");
    put("back", -1350 * p);
    put("town", 390 - 4500 * p);
    put("field", -6960 * p);
    put("train", -158 + 28 * Math.sin(angle * 2));
    put("sun", 115 * Math.sin(angle));
    root.style.setProperty(
      "--twilight",
      Math.pow(Math.sin(Math.PI * p), 4).toFixed(3),
    );
    root.style.setProperty("--trip", 100 * p + "%");
    setKm(Math.min(distance - 1, Math.floor(p * distance + 1e-8)));
  }
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const stop = Number(new URLSearchParams(location.search).get("stop"));
    if (
      location.hash === "#ride" &&
      Number.isInteger(stop) &&
      stop >= 1 &&
      stop <= chapters.length
    ) {
      draw(((stop - 1) * duration) / chapters.length);
      linked.current = true;
    }
  }, []);
  useEffect(() => {
    if (!paused && linked.current) {
      linked.current = false;
      return;
    }
    setRequested(!paused);
  }, [paused]);
  function visit(i: number) {
    const chosen = (i + chapters.length) % chapters.length;
    draw((chosen * duration) / chapters.length);
    setRequested(false);
  }
  useEffect(() => {
    setTicket("");
    setManual("");
  }, [index]);
  async function copyStop() {
    setRequested(false);
    const link = new URL("/#ride", location.origin);
    link.searchParams.set("stop", String(index + 1));
    try {
      await navigator.clipboard.writeText(link.href);
      setTicket(ta ? "இணைப்பு நகலெடுக்கப்பட்டது" : "Chapter link copied");
      setManual("");
    } catch {
      setTicket(ta ? "இணைப்பை நகலெடுக்கவும்" : "Select and copy the link");
      setManual(link.href);
    }
  }
  useEffect(() => {
    if (!active) return;
    let previous = performance.now(),
      frame = 0;
    function tick(now: number) {
      if (now - previous >= 1000 / 30) {
        draw(elapsed.current + now - previous);
        previous = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      previous = performance.now();
      if (!document.hidden) frame = requestAnimationFrame(tick);
    }
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [active]);
  return (
    <section
      className="railStory wrap"
      id="ride"
      ref={box}
      lang={ta ? "ta" : "en"}
      data-moving={active}
      data-stop={index + 1}
    >
      <div className="railTitle">
        <h2>{ta ? "என் பயணம்" : "My journey"}</h2>
        <a href="/journey">
          {ta ? "காலவரிசை" : "Timeline"}
          <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="routeFrame">
        <div className="rScene">
          <Panorama />
          <div className="stationPlate">
            <TrainFront size={17} aria-hidden />
            <span>{chapter[lang]}</span>
          </div>
        </div>
        <div className="rControls">
          <button
            onClick={() => {
              linked.current = false;
              const stops = box.current?.querySelector("details");
              if (stops) stops.open = false;
              setRequested(!requested);
            }}
            aria-label={
              ta
                ? requested
                  ? "பயணத்தை நிறுத்து"
                  : "பயணத்தைத் தொடங்கு"
                : requested
                  ? "Pause journey"
                  : "Play journey"
            }
          >
            {requested ? <Pause size={19} /> : <Play size={19} />}
          </button>
          <div className="odometer" aria-live="off">
            <small>{ta ? "கற்பனைப் பயணம்" : "Illustrated route"}</small>
            <strong>
              <b>{km}</b> <span>/</span> {distance} {ta ? "கி.மீ." : "km"}
            </strong>
          </div>
          <div className="routeProgress" aria-hidden="true">
            <i />
            {chapters.map((c, i) => (
              <b key={c[0]} data-reached={i <= index} />
            ))}
          </div>
        </div>
        <details
          className="stopList"
          onToggle={(e) => {
            if (e.currentTarget.open) setRequested(false);
          }}
        >
          <summary>
            <span>{ta ? "அத்தியாயங்கள்" : "Chapters"}</span>
            <b>
              {String(index + 1).padStart(2, "0")} / {chapters.length}
            </b>
            <ChevronDown size={18} aria-hidden />
          </summary>
          <div>
            {chapters.map((c, i) => (
              <button
                key={c[0]}
                type="button"
                aria-current={i === index ? "step" : undefined}
                onClick={(e) => {
                  visit(i);
                  const el = e.currentTarget.closest("details");
                  if (el) {
                    el.open = false;
                    el.querySelector("summary")?.focus({ preventScroll: true });
                  }
                }}
              >
                <b>{String(i + 1).padStart(2, "0")}</b>
                {c[lang]}
              </button>
            ))}
          </div>
        </details>
        <div className="rText" key={index} id="chapter-story">
          <h3>{chapter[lang + 1]}</h3>
          <p>{chapter[lang + 2]}</p>
          <a href={chapter[6]}>
            {
              (ta
                ? [
                    "என் கதை",
                    "சுயவிவரம்",
                    "பயிற்சிப் பட்டறை",
                    "திட்டம்",
                    "விருது",
                    "பயிற்சி",
                    "IEEE",
                    "டிராக்கர்",
                    "மேஸ்திரி",
                    "தொடர்பு",
                  ]
                : [
                    "My story",
                    "Student profile",
                    "Workshop",
                    "Career advisor",
                    "View award",
                    "Internship",
                    "IEEE chapter",
                    "Explore Tracker",
                    "Mestri Ledger",
                    "Contact me",
                  ])[index]
            }
            <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="railTicket">
          <div className="railActions">
            <button
              aria-label={ta ? "முந்தைய அத்தியாயம்" : "Previous chapter"}
              onClick={() => visit(index - 1)}
            >
              <ChevronLeft size={19} />
            </button>
            <button
              onClick={copyStop}
              aria-label={ta ? "அத்தியாய இணைப்பை நகலெடு" : "Copy chapter link"}
            >
              <Link2 size={17} />
              {ta ? "இணைப்பு" : "Copy link"}
            </button>
            <button
              aria-label={ta ? "அடுத்த அத்தியாயம்" : "Next chapter"}
              onClick={() => visit(index + 1)}
            >
              <ChevronRight size={19} />
            </button>
          </div>
          <span role="status">{ticket}</span>
          {manual && (
            <input
              aria-label={ta ? "இணைப்பு" : "Chapter URL"}
              readOnly
              onFocus={(e) => e.target.select()}
              value={manual}
            />
          )}
        </div>
      </div>
    </section>
  );
}
