"use client";
import { useTamil } from "./useTamil";
import { useState } from "react";
import {
  MonitorSmartphone,
  Workflow,
  Database,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
const maps: Record<string, string[][]> = {
  "contest-tracker": [
    [
      "React dashboard",
      "React முகப்பு",
      "Faculty choose a contest and cohort.",
      "ஆசிரியர் போட்டியையும் மாணவர் குழுவையும் தேர்வு செய்கிறார்.",
    ],
    [
      "FastAPI checks",
      "FastAPI சரிபார்ப்பு",
      "Verify participation separately from the number solved. A timeout keeps the record pending.",
      "வருகையையும் தீர்த்த கணக்குகளையும் தனித்தனியாகச் சரிபார்க்கிறோம். பதில் வராவிட்டால் பதிவு நிலுவையில் இருக்கும்.",
    ],
    [
      "PostgreSQL",
      "PostgreSQL",
      "Save the contest snapshot so the report can distinguish unverified entries from absences.",
      "உறுதியாகாத பதிவையும் வராதவரையும் வேறுபடுத்த போட்டி விவரங்களைச் சேமிக்கிறோம்.",
    ],
  ],
  "cybertrack-nexus": [
    [
      "Android WebView",
      "Android WebView",
      "A mentor selects a student in the React interface.",
      "வழிகாட்டி React திரையில் ஒரு மாணவரைத் தேர்வு செய்கிறார்.",
    ],
    [
      "Role check",
      "அனுமதி",
      "Check the current assignment when the report is requested.",
      "அறிக்கையைக் கேட்கும்போது மாணவர் அந்த வழிகாட்டியின் குழுவில் உள்ளாரா எனச் சரிபார்க்கிறோம்.",
    ],
    [
      "Student report",
      "மாணவர் அறிக்கை",
      "Export only the allowed student data. Omit private mentor notes.",
      "அனுமதிக்கப்பட்ட மாணவர் தகவல்கள் மட்டுமே அறிக்கையில் இருக்கும். தனிப்பட்ட குறிப்புகள் சேராது.",
    ],
  ],
  "mestri-ledger": [
    [
      "Flutter entry",
      "Flutter பதிவு",
      "Record a full or half shift and the daily wage.",
      "முழுநாள் அல்லது அரைநாள் வேலை மற்றும் தினக்கூலியைப் பதிவு செய்யலாம்.",
    ],
    [
      "Offline ledger",
      "உள்ளூர் கணக்கு",
      "Keep advances and payments as separate entries so a deduction can be checked.",
      "முன்பணத்தையும் கொடுத்த சம்பளத்தையும் தனியாகப் பதிவு செய்து சரிபார்க்கலாம்.",
    ],
    [
      "Tamil playback",
      "தமிழில் கேட்க",
      "Read out the remaining balance in Tamil from the same calculation used on screen.",
      "திரையில் உள்ள அதே கணக்கின் அடிப்படையில் மீதித் தொகையைத் தமிழில் கேட்கலாம்.",
    ],
  ],
  "career-advisory": [
    [
      "React profile",
      "React சுயவிவரம்",
      "Students enter their interests and skills.",
      "மாணவர்கள் விருப்பங்களையும் திறன்களையும் பதிவு செய்கிறார்கள்.",
    ],
    [
      "Node.js service",
      "Node.js சேவை",
      "Use profile information to suggest study paths.",
      "சுயவிவரத்தின் அடிப்படையில் படிப்புகளைப் பரிந்துரைக்கிறோம்.",
    ],
    [
      "SQLite records",
      "SQLite பதிவுகள்",
      "Use stored information to explore options and follow up with a scholarship search.",
      "சேமித்த தகவல்களைக் கொண்டு வாய்ப்புகளைப் பார்த்து உதவித்தொகைகளைத் தேடலாம்.",
    ],
  ],
};
export default function Architecture({ slug }: { slug: string }) {
  const [step, setStep] = useState(0),
    [ta, setTa] = useTamil();
  const flow = maps[slug],
    icons = [MonitorSmartphone, Workflow, Database];
  return (
    <figure className="blueprint" lang={ta ? "ta" : "en"}>
      <figcaption>
        <strong>
          {ta ? "செயலி எப்படி இயங்குகிறது?" : "How the system works"}
        </strong>
        <button type="button" onClick={() => setTa()}>
          {ta ? "English" : "தமிழ்"}
        </button>
      </figcaption>
      <ol>
        {flow.map((item, i) => {
          const Icon = icons[i];
          return (
            <li key={i}>
              <button
                type="button"
                aria-pressed={i === step}
                onClick={() => setStep(i)}
              >
                <Icon size={22} aria-hidden />
                <span>{item[ta ? 1 : 0]}</span>
              </button>
              {i < 2 && <ArrowRight aria-hidden size={18} />}
            </li>
          );
        })}
      </ol>
      <div aria-live="polite" aria-atomic="true">
        <div key={step}>
          <CheckCircle2 aria-hidden size={20} />
          <span>
            <b>0{step + 1} / 03</b> {flow[step][ta ? 3 : 2]}
          </span>
        </div>
      </div>
    </figure>
  );
}
