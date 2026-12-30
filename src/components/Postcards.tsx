"use client";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./postcards.css";

const notes = [
  {
    url: "/projects/mestri-ledger#projects",
    en: [
      "Home",
      "Dharmapuri",
      "What does ₹2,500 sound like?",
      "Two thousand five hundred. Back home, I’d say it in Tamil. That’s why I gave Mestri Ledger a voice. A worker can hear the balance after an advance and check it with the person who recorded the shift.",
      "Try the wage calculator",
    ],
    ta: [
      "ஊர்",
      "தருமபுரி",
      "₹2,500 எப்படி ஒலிக்கும்?",
      "இரண்டாயிரத்து ஐந்நூறு ரூபாய். ஊரில் இப்படித்தான் சொல்வேன். அதனால்தான் மேஸ்திரி லெட்ஜரில் முன்பணம் போக மீதமுள்ள சம்பளத்தைத் தமிழில் கேட்கும் வசதியைச் சேர்த்தேன்.",
      "மேஸ்திரி லெட்ஜர்",
    ],
  },
  {
    url: "/projects/contest-tracker",
    en: [
      "Campus",
      "Nandha Engineering College",
      "One blank cell. Two explanations.",
      "A classmate might have missed the contest. Or the result might still be loading. When I designed our tracker, I gave faculty a third option besides present and absent. They can leave the result pending until they know.",
      "See how verification works",
    ],
    ta: [
      "கல்லூரி",
      "நந்தா பொறியியல் கல்லூரி",
      "காலியான ஓர் இடம். இரண்டு காரணங்கள்.",
      "என் நண்பர் போட்டியில் கலந்து கொள்ளாமல் இருக்கலாம். அல்லது முடிவு இன்னும் வராமல் இருக்கலாம். அதனால்தான் முடிவு உறுதியாகும் வரை ஆசிரியர்கள் காத்திருக்க எங்கள் செயலியில் தனி நிலையைச் சேர்த்தேன்.",
      "சரிபார்க்கும் முறை",
    ],
  },
  {
    url: "/credentials#smc",
    en: [
      "IEEE",
      "Erode",
      "Who gets to try it first?",
      "I’ve helped organise six IEEE events with faculty and student volunteers. When I think about a hands-on workshop, I picture the person who has never opened the tool. What could they try in the first ten minutes?",
      "Explore my chapter work",
    ],
    ta: [
      "IEEE",
      "ஈரோடு",
      "முதலில் யார் முயற்சி செய்வது?",
      "ஆசிரியர்கள், மாணவத் தன்னார்வலர்களுடன் ஆறு IEEE நிகழ்ச்சிகளை நடத்த உதவினேன். ஒரு பயிற்சியைத் திட்டமிடும்போது அந்தக் கருவியைப் புதிதாகப் பார்க்கும் மாணவரை நினைப்பேன். முதல் பத்து நிமிடங்களில் அவர் என்ன செய்து பார்க்கலாம்?",
      "என் IEEE பணிகள்",
    ],
  },
];
export default function Postcards({
  ta,
  paused,
}: {
  ta: boolean;
  paused: boolean;
}) {
  const [index, setIndex] = useState(0);
  const language = ta ? "ta" : "en";
  const [, place, title, body, action] = notes[index][language];
  return (
    <section
      id="postcards"
      className="wrap postcards"
      lang={language}
      data-still={paused}
    >
      <div className="postHead">
        <h2>{ta ? "என் அஞ்சலட்டைகள்" : "Postcards from Nanthish"}</h2>
        <div
          role="group"
          aria-label={ta ? "அட்டை தேர்வு" : "Choose a postcard"}
        >
          {notes.map((note, i) => (
            <button
              key={i}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              {note[language][0]}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        <article key={index} className="postSheet" data-card={index}>
          <div className="postArt" aria-hidden="true">
            <svg viewBox="0 0 360 300" preserveAspectRatio="xMidYMid slice">
              <circle cx="238" cy="102" r="48" fill="#fff3bc" />
              <path
                d="M0 180L90 99 169 171 272 123 360 174V300H0"
                fill="currentColor"
                opacity=".35"
              />
              <path
                d="M0 164Q86 207 152 178T360 152V300H0"
                fill="currentColor"
                opacity=".55"
              />
              <path d="M0 213Q156 139 360 229V300H0" fill="currentColor" />
              {index === 0 ? (
                <g stroke="#ffd88a" strokeWidth="4" fill="none">
                  <path d="M0 232Q160 164 360 253M0 258Q172 177 360 281M0 289Q195 182 345 308M137 300L187 206 240 300" />
                  <path d="M68 201V168H125V201Z" fill="#ffe1a1" />
                  <path
                    d="M50 171L74 146H120L142 171Z"
                    stroke="none"
                    fill="#bc4838"
                  />
                </g>
              ) : index === 1 ? (
                <g fill="#fff0bf">
                  <path d="M65 208V134H295V208Z" />
                  <path
                    fill="#cf5636"
                    d="M57 135H303V126H215L180 91 145 126H57Z"
                  />
                  <path
                    d="M161 208V165A19 19 0 0 1 199 165V208"
                    fill="currentColor"
                  />
                  {[80, 105, 130, 217, 242, 267].map((x) => (
                    <path
                      key={x}
                      d={`M${x} 145h13v20h-13z m0 30h13v20h-13z`}
                      fill="currentColor"
                    />
                  ))}
                </g>
              ) : (
                <g stroke="#fff5bf" strokeWidth="3" fill="#ffbd51">
                  <path
                    d="M68 175L132 118 185 188 265 141 304 194M132 118L265 141"
                    fill="none"
                  />
                  {[
                    [68, 175],
                    [132, 118],
                    [185, 188],
                    [265, 141],
                    [304, 194],
                  ].map(([x, y]) => (
                    <circle key={x} cx={x} cy={y} r="9" />
                  ))}
                </g>
              )}
              <g className="postKite">
                <path
                  d="M102 86Q121 105 88 113T22 146"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                />
                <path d="M85 53L121 36 138 67 102 86Z" fill="#ed4933" />
                <path d="M85 53L138 67 121 36 102 86Z" fill="#ffbd4b" />
              </g>
            </svg>
            <span>TN / 0{index + 1}</span>
          </div>
          <div className="postNote">
            <small>{place}</small>
            <h3>{title}</h3>
            <p>{body}</p>
            <a href={notes[index].url}>
              {action} <ArrowUpRight size={17} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
