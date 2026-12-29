import { memo, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, ArrowUpRight } from "lucide-react";

const stops = [
  [
    "Home",
    "Dharmapuri district",
    "Dharmapuri is home. When I build an app, I think about how someone here would use it on a phone, in Tamil.",
    "வீடு",
    "தருமபுரி மாவட்டம்",
    "தருமபுரி என் சொந்த ஊர். இங்குள்ளவர்கள் தங்கள் கைப்பேசியில் தமிழில் எப்படி ஒரு செயலியைப் பயன்படுத்துவார்கள் என்று யோசித்தே அதை உருவாக்குகிறேன்.",
  ],
  [
    "Fields",
    "Work and wages",
    "I built Mestri Ledger so a construction crew can hear a week’s pay in Tamil, including what’s left after an advance.",
    "வயல்கள்",
    "உழைப்பும் ஊதியமும்",
    "முன்பணம் போக மீதமுள்ள வாரக் கூலியைத் தமிழில் கேட்டறிய மேஸ்திரி லெட்ஜரை உருவாக்கினேன்.",
  ],
  [
    "College",
    "Erode district",
    "At Nandha Engineering College, I study Cyber Security and lead the team behind our coding contest tracker.",
    "கல்லூரி",
    "ஈரோடு மாவட்டம்",
    "ஈரோடு நந்தா பொறியியல் கல்லூரியில் சைபர் பாதுகாப்பு படிக்கிறேன். நிரலாக்கப் போட்டிகளைக் கண்காணிக்கும் எங்கள் குழுவை வழிநடத்துகிறேன்.",
  ],
];
const run = 42;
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
      </defs>
      <path fill="url(#rSky)" d="M0 0h900v350H0z" />
      <circle cx="553" cy="79" r="44" fill="#fff9da" />
      <g className="backRange">
        {list(5).map((i) => (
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
        {list(20).map((i) => (
          <g key={i} transform={`translate(${i * 144} 178)`}>
            <circle cy="-9" r="24" fill="#377959" />
            <circle cx="23" cy="-4" r="19" fill="#246961" />
            <use
              href="#rTree"
              transform={`translate(58 3) scale(${i % 3 === 1 ? 0.68 : 1})`}
            />
          </g>
        ))}
        <use href="#rHouse" x="290" y="131" />
        <use href="#rHouse" transform="translate(393 113) scale(1.35)" />
        <use href="#rHouse" x="553" y="129" />
        <use href="#rTree" transform="translate(360 183) scale(1.2)" />
        <g transform="translate(1350 126)">
          <path fill="#b85834" d="M-91 52V0H92v52" />
          <path fill="#eab754" d="M-108 2Q0-112 110 2Z" />
          <path fill="#533e39" d="M-28 54V22q28-27 56 0v32" />
        </g>
        <g transform="translate(2250 180)">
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
      </g>
      <path fill="#624b44" d="M0 231h900v13H0z" />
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
                fill="#154464"
              />
            ))}
          </g>
        ))}
        <path fill="#df4621" d="M584 228v-41h66q27 0 58 41Z" />
        <path fill="#19374c" d="M623 194h44l14 13h-58zM584 227h122v5H584Z" />
        <path fill="#ffe5a9" d="M584 212H690l6 7H584Z" />
        <circle fill="white" cx="695" cy="220" r="5" />
      </g>
      <path fill="url(#rice)" d="M0 242h900v108H0z" />
      <g className="rFields">
        {list(38).map((i) => (
          <g key={i} transform={`translate(${i * 87} 0)`}>
            <path d="M0 349l69-103" stroke="#f1da73" strokeWidth="5" />
            <use href="#paddy" x="45" y="342" />
            <use href="#paddy" transform="translate(72 278) scale(.65)" />
          </g>
        ))}
        {[394, 817, 1407, 1482, 1810].map((x, i) => (
          <g
            key={x}
            transform={`translate(${x} 310) scale(${i % 2 ? -0.88 : 1} 1)`}
            color={i % 2 ? "#a83829" : "#177790"}
          >
            <use href="#worker" />
          </g>
        ))}
        {["DHARMAPURI", "TAMIL NADU", "ERODE"].map((place, i) => (
          <g key={place} transform={`translate(${514 + i * 1080} 254)`}>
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
              {["தருமபுரி", "தமிழ்நாடு", "ஈரோடு"][i]}
            </text>
            <text
              textAnchor="middle"
              fill="#323125"
              fontSize="15"
              fontWeight="800"
              y="26"
            >
              {place}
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
  const clock = useRef(0);
  const [stop, setStop] = useState(0);
  const [speed, rate] = useState(1);
  const [playing, play] = useState(false);
  const [visible, show] = useState(false);
  const [ended, end] = useState(false);
  const lang = ta ? 3 : 0;
  function draw(t: number) {
    clock.current = t;
    const u = Math.min(1, Math.max(0, (t - 2) / (run - 4)));
    const p = u * u * (3 - 2 * u);
    const root = box.current!;
    for (const [name, dx] of Object.entries({
      back: -530,
      town: -1800,
      field: -2160,
      train: -150 + 550 * p - 160 * p * p,
    })) {
      root.style.setProperty(
        "--" + name,
        (name === "train" ? dx : dx * p) + "px",
      );
    }
    root.style.setProperty("--trip", 100 * p + "%");
    setStop(Math.round(p * 2));
    if (t >= run) {
      end(true);
      play(false);
    }
  }
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => show(e.intersectionRatio >= 0.32),
      {
        threshold: 0.32,
      },
    );
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (clock.current < run) play(!paused);
  }, [paused]);
  useEffect(() => {
    if (!playing || !visible) return;
    let last = performance.now(),
      id = 0;
    function tick(now: number) {
      const t = Math.min(
        run,
        clock.current + (Math.min(100, now - last) * speed) / 1000,
      );
      last = now;
      draw(t);
      if (t < run) id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, visible, speed]);
  return (
    <section className="railStory wrap" id="ride" ref={box}>
      <div className="railTitle">
        <h2>{ta ? "என் பயணம்" : "Home to college"}</h2>
        <a href="/journey">
          {ta ? "என் கதை" : "My story"} <ArrowUpRight size={17} />
        </a>
      </div>
      <div className="routeFrame">
        <div className="rScene">
          <Panorama />
        </div>
        <div className="rControls">
          <button
            aria-label={
              ended
                ? "Replay journey"
                : playing
                  ? "Pause journey"
                  : "Play journey"
            }
            onClick={() => {
              if (ended) {
                draw(0);
                end(false);
              }
              play(!playing);
            }}
          >
            {ended ? <RotateCcw /> : playing ? <Pause /> : <Play />}
          </button>
          <div>
            {[0.5, 1, 2].map((n) => (
              <button
                key={n}
                aria-pressed={speed === n}
                onClick={() => rate(n)}
              >
                {n}×
              </button>
            ))}
          </div>
          <a
            href={
              [
                "/journey",
                "/projects/mestri-ledger",
                "/projects/contest-tracker",
              ][stop]
            }
          >
            {
              [
                ta ? "என் கதை" : "My roots",
                ta ? "மேஸ்திரி" : "Mestri Ledger",
                ta ? "டிராக்கர்" : "Tracker",
              ][stop]
            }{" "}
            ↗
          </a>
        </div>
        <div className="railStops">
          {stops.map((s, i) => (
            <button
              key={i}
              aria-pressed={i === stop}
              onClick={() => {
                play(false);
                draw((i * run) / 2);
                end(i === 2);
              }}
            >
              {s[lang]}
            </button>
          ))}
        </div>
        <div className="rText" key={stop} lang={ta ? "ta" : "en"}>
          <h3>{stops[stop][lang + 1]}</h3>
          <p>{stops[stop][lang + 2]}</p>
        </div>
      </div>
    </section>
  );
}
