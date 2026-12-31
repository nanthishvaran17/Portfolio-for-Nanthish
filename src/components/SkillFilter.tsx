import { useState, useEffect } from "react";
import { featuredSkills, skillIndex } from "@/data/skills";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import "./skillFilter.css";
const counts = featuredSkills.map(
  (skill) => skillIndex.filter((tags) => tags.includes(skill)).length,
);
export default function SkillFilter({
  chosen,
  change,
  every,
  mode,
  ta,
}: {
  chosen: string[];
  change: (next: string[]) => void;
  every: boolean;
  mode: (all: boolean) => void;
  ta: boolean;
}) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (
      new URLSearchParams(location.search).get("skills") === "open" ||
      chosen.length
    )
      setOpen(true);
  }, [chosen]);
  const label = (a: string, b: string) => (ta ? b : a);
  return (
    <details
      id="skills-filter"
      className="skillBoard"
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary>
        <SlidersHorizontal size={18} />
        {label("Find projects by skill", "திறன் வாரியாகத் தேடுங்கள்")}
        <span>{chosen.length || ""}</span>
        <ChevronDown size={18} />
      </summary>
      <p>
        {label(
          "Counts cover the full library. Pick tools to narrow the projects below.",
          "எண்ணிக்கைகள் முழுத் தொகுப்புக்குமானவை. கீழே உள்ள திட்டங்களை வடிகட்டக் கருவிகளைத் தேர்ந்தெடுங்கள்.",
        )}
      </p>
      <div
        className="skillMode"
        role="group"
        aria-label={label("Match skills", "பொருத்தம்")}
      >
        {[false, true].map((all) => (
          <button
            key={String(all)}
            aria-pressed={every === all}
            onClick={() => mode(all)}
          >
            {all
              ? label("All selected", "அனைத்தும்")
              : label("Any selected", "ஏதேனும் ஒன்று")}
          </button>
        ))}
        {chosen.length > 0 && (
          <button onClick={() => change([])}>
            {label("Clear skills", "தேர்வை நீக்கு")}
          </button>
        )}
      </div>
      <div className="skillGrid">
        {featuredSkills.map((skill, i) => {
          const selected = chosen.includes(skill);
          return (
            <button
              key={skill}
              aria-label={skill + " · " + counts[i]}
              aria-pressed={selected}
              onClick={() =>
                change(
                  selected
                    ? chosen.filter((x) => x !== skill)
                    : chosen.concat(skill),
                )
              }
            >
              {skill}
              <strong>{counts[i]}</strong>
              <i
                aria-hidden="true"
                style={{ width: (counts[i] / Math.max(...counts)) * 100 + "%" }}
              />
            </button>
          );
        })}
      </div>
    </details>
  );
}
