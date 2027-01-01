import type { LucideIcon } from "lucide-react";
import { ArrowDownRight } from "lucide-react";
const sketches: Record<string, string[]> = {
  "Namma Seva Agent": [
    "சான்றிதழ் பெறுவது எப்படி?",
    "தமிழில் வழிகாட்டுதல்",
    "chat",
    "தமிழில் கேள்வி",
    "சேவை வழிகாட்டி",
  ],
  "Smart Excel Scan": [
    "Photographed table",
    "Spreadsheet rows",
    "table",
    "அட்டவணைப் படம்",
    "விரிதாள்",
  ],
  "VisionNext AI": [
    "What’s in this photo?",
    "Objects & answers",
    "chat",
    "படத்தில் என்ன உள்ளது?",
    "பொருட்களின் விவரம்",
  ],
  "NEC Results 2.0": [
    "Exam result PDF",
    "Class report",
    "table",
    "தேர்வு முடிவுகள்",
    "வகுப்பு அறிக்கை",
  ],
  ShardDrive: [
    "Drive A + Drive B",
    "One file browser",
    "list",
    "இரு கணக்குகள்",
    "ஒரே கோப்பகம்",
  ],
  "Farm Saathi": [
    "Field readings",
    "Irrigation controls",
    "trend",
    "வயல் தரவு",
    "நீர்ப்பாசனம்",
  ],
  "Pilot AI": [
    "Rough idea",
    "Requirements & plan",
    "list",
    "தொடக்க யோசனை",
    "செயல் திட்டம்",
  ],
  "CTF-PRO": [
    "Exercise notes",
    "Evidence & findings",
    "list",
    "பயிற்சிக் குறிப்புகள்",
    "கண்டறிந்தவை",
  ],
  "ML Model Comparison": [
    "Model A · Model B",
    "Feature importance",
    "trend",
    "இரண்டு மாதிரிகள்",
    "காரணிகள்",
  ],
  "Solar Management": [
    "Solar sites",
    "Project overview",
    "list",
    "சூரிய மின் நிலையங்கள்",
    "திட்ட விவரம்",
  ],
  "Satellite Intelligence": [
    "Satellite image",
    "Land cover",
    "land",
    "செயற்கைக்கோள் படம்",
    "நில வகைகள்",
  ],
  EcoSphere: [
    "Environmental interests",
    "Study & career options",
    "land",
    "சுற்றுச்சூழல் ஆர்வம்",
    "படிப்பு வாய்ப்புகள்",
  ],
  "SmartCopyPaste Pro": [
    "Copied code",
    "Editor formatting",
    "code",
    "நிரல் வரிகள்",
    "வடிவமைப்பு",
  ],
  "Personal portfolio": [
    "Dharmapuri",
    "My illustrated journey",
    "land",
    "தருமபுரி",
    "என் பயணம்",
  ],
  PUMS: ["Sensor input", "Automation", "trend", "உணரி தரவு", "தானியக்கம்"],
  "Robits Automatic Car": [
    "Road ahead",
    "Vehicle response",
    "land",
    "சாலை",
    "வாகன இயக்கம்",
  ],
  "Smart E-Waste Exchange": [
    "Unused electronics",
    "Reuse or recycle",
    "list",
    "பழைய சாதனங்கள்",
    "மறுசுழற்சி",
  ],
};
export function ProjectSketch({
  name,
  Icon,
  ta,
}: {
  name: string;
  Icon: LucideIcon;
  ta: boolean;
}) {
  const [input, output, mode, taInput, taOutput] = sketches[name] || [];
  if (!mode) return null;
  return (
    <div className="projectSketch">
      <div>
        <Icon size={20} />
        <span>{ta ? "விளக்கப்படம்" : "Illustration"}</span>
      </div>
      <strong>{ta ? taInput : input}</strong>
      <svg viewBox="0 0 240 48" width="240" height="48">
        {mode === "land" ? (
          <>
            <circle fill="#ffaa37" cx="181" cy="14" r="12" />
            <path fill="#87cbcb" d="M0 42L54 5L138 42L194 17L240 36V48H0Z" />
            <path fill="#266584" d="M0 29L57 45L144 16L240 48H0Z" />
          </>
        ) : mode === "chat" ? (
          <>
            <rect width="140" height="20" rx="9" fill="#d6ebfb" />
            <rect
              x="75"
              y="25"
              width="165"
              height="21"
              rx="10"
              fill="#1451ae"
            />
            <path d="M12 10h92" stroke="#397197" strokeWidth="4" />
            <path d="M93 36h76" stroke="#fff" strokeWidth="4" />
          </>
        ) : mode === "table" ? (
          <>
            <rect width="240" height="46" rx="6" fill="#e3eff9" />
            <rect width="240" height="12" rx="4" fill="#027567" />
            <path
              stroke="white"
              strokeWidth="2"
              d="M0 24h240M0 35h240M80 0v48M155 0v48"
            />
          </>
        ) : mode === "trend" ? (
          <>
            <path d="M0 15h240M0 37h240" stroke="#d6e4f7" />
            <path
              d="M1 41L32 27L77 33L116 7L141 12L177 29L200 14L239 3"
              stroke="#0a806f"
              fill="none"
              strokeWidth="4"
            />
          </>
        ) : (
          <>
            {[138, 202, 110].map((w, i) => (
              <g key={w} transform={"translate(0 " + i * 16 + ")"}>
                <rect width="10" height="10" rx="3" fill="#087969" />
                <rect
                  x={mode === "code" && i === 1 ? 35 : 19}
                  width={w}
                  height="9"
                  rx="4"
                  fill={i === 1 ? "#82b9f0" : "#ccdef4"}
                />
              </g>
            ))}
          </>
        )}
      </svg>
      <div>
        <ArrowDownRight size={18} />
        {ta ? taOutput : output}
      </div>
    </div>
  );
}
