"use client";
import { useRef, useState, useEffect, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Copy,
  Link2,
  Search,
  Trophy,
  Users,
  X,
} from "lucide-react";
import {
  groups,
  milestones,
  linkedin,
  licenses,
  issuerLink,
  type Milestone,
} from "@/data/milestones";
import "./honors.css";

const symbols = {
  Awards: Trophy,
  Learning: BookOpen,
  Leadership: Users,
  Events: CalendarDays,
};
export function Highlights() {
  const [index, set] = useState(0);
  const picks = milestones.filter((m) =>
    ["innovation", "robotics", "leetcode", "smc", "cisco", "srms"].includes(
      m.id,
    ),
  );
  const active = picks[index],
    Icon = symbols[active.group];
  const turn = (n: number) => set((index + n + picks.length) % picks.length);
  const start = useRef([0, 0]);
  return (
    <section
      className="wrap spotlight"
      aria-label="Featured milestones"
      data-kind={active.group}
      onTouchStart={(e) =>
        (start.current = [e.touches[0].clientX, e.touches[0].clientY])
      }
      onTouchEnd={(e) => {
        const x = e.changedTouches[0].clientX - start.current[0],
          y = e.changedTouches[0].clientY - start.current[1];
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y)) turn(x < 0 ? 1 : -1);
      }}
      onKeyDown={(e) => {
        if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
          e.preventDefault();
          turn(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="medalArt" key={active.id} aria-hidden="true">
        <i />
        <i />
        <div>
          <Icon strokeWidth={1.55} />
        </div>
      </div>
      <div className="winCopy" aria-live="polite">
        <div key={active.id}>
          <span>
            {active.kind} · {active.issuer}
          </span>
          <h2>{active.title}</h2>
          <p>{active.note}</p>
        </div>
        <div className="awardLinks">
          <a href={"/credentials#" + active.id}>
            View details <ArrowUpRight size={17} />
          </a>
          <a href="/credentials">All milestones ({milestones.length}) →</a>
        </div>
      </div>
      <div className="turners">
        <button aria-label="Previous milestone" onClick={() => turn(-1)}>
          <ChevronLeft />
        </button>
        <span>
          {index + 1} / {picks.length}
        </span>
        <button aria-label="Next milestone" onClick={() => turn(1)}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
function groupHash(name: string) {
  return name === "All" ? "" : "#" + name.toLowerCase();
}

export default function Honors() {
  const [linked, onlyLinked] = useState(false);
  const [category, filter] = useState("All"),
    [query, search] = useState(""),
    [active, select] = useState<Milestone>(),
    [status, notify] = useState("");
  const ref = useRef<HTMLDialogElement>(null);
  const matches = milestones.filter(
    (m) =>
      (!linked || !!issuerLink(m)) &&
      (category === "All" || m.group === category) &&
      query
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .every((t) =>
          [m.title, m.note, m.issuer, m.date, m.kind, m.group, m.code]
            .join(" ")
            .toLowerCase()
            .includes(t),
        ),
  );
  function choose(g: string) {
    filter(g);
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search + groupHash(g),
    );
  }
  function show(m: Milestone) {
    select(m);
    notify("");
    ref.current?.showModal();
    history.replaceState(history.state, "", "#" + m.id);
  }
  useEffect(() => {
    function sync() {
      const found = milestones.find((m) => "#" + m.id === location.hash);
      if (found) show(found);
      else {
        search("");
        filter(
          groups.find((group) => groupHash(group) === location.hash) ?? "All",
        );
        ref.current?.close();
      }
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  async function copy(text: string, message: string) {
    try {
      await navigator.clipboard.writeText(text);
      notify(message);
    } catch {
      notify("Select and copy the text or browser address manually.");
    }
  }
  return (
    <section className="honors" id="learning" tabIndex={-1}>
      <details className="records">
        <summary>
          Certificate gallery ·{" "}
          {milestones.filter((m) => m.group === "Learning").length} learning
          records
        </summary>
        <p>
          These cards summarise the records. Open a card to see its source and
          any available credential ID.
        </p>
        <div>
          {milestones
            .filter((m) => m.group === "Learning")
            .sort((a, b) => Number(!!issuerLink(b)) - Number(!!issuerLink(a)))
            .map((m) => (
              <button
                key={m.id}
                type="button"
                aria-haspopup="dialog"
                onClick={() => show(m)}
              >
                <span>{m.issuer}</span>
                <strong>{m.title}</strong>
                <small>
                  {issuerLink(m)
                    ? "Issuer link ↗"
                    : m.resume
                      ? "Resume ↗"
                      : "LinkedIn profile ↗"}
                </small>
              </button>
            ))}
        </div>
      </details>
      <div className="honorTools">
        <div className="honorTabs" role="group" aria-label="Filter milestones">
          {["All", ...groups].map((g) => (
            <button
              key={g}
              onClick={() => choose(g)}
              aria-pressed={category === g}
            >
              {g}{" "}
              <small>
                {milestones.filter((m) => g === "All" || g === m.group).length}
              </small>
            </button>
          ))}
        </div>
        <label>
          <Search size={17} />
          <input
            type="search"
            value={query}
            aria-label="Search milestones"
            placeholder="Search by title, issuer or ID"
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <label className="proofFilter">
        <input
          type="checkbox"
          checked={linked}
          onChange={(e) => onlyLinked(e.target.checked)}
        />
        With direct issuer links (
        {milestones.filter((m) => issuerLink(m)).length})
      </label>
      <div className="countLine" role="status">
        {matches.length ? (
          <span>
            {matches.length} {matches.length === 1 ? "entry" : "entries"}
          </span>
        ) : (
          <span>No matches. Try a shorter title, issuer or credential ID.</span>
        )}
        {(category !== "All" || linked || query) && (
          <button
            onClick={() => {
              onlyLinked(false);
              choose("All");
              search("");
            }}
          >
            Clear filters
          </button>
        )}
      </div>
      <div className="honorGrid" key={category}>
        {matches.map((m, i) => {
          const Icon = symbols[m.group];
          return (
            <button
              key={m.id}
              className="badgeCard"
              data-kind={m.group}
              style={{ "--delay": Math.min(i, 8) * 45 + "ms" } as CSSProperties}
              onClick={() => show(m)}
              aria-haspopup="dialog"
            >
              <span className="badgeTop">
                <i>
                  <Icon />
                </i>
                <span>{m.kind}</span>
                <ArrowUpRight size={18} />
              </span>
              <strong>{m.title}</strong>
              <span>{m.issuer}</span>
              {m.date && <small>{m.date}</small>}
            </button>
          );
        })}
      </div>
      <dialog
        ref={ref}
        className="awardDialog"
        aria-labelledby="awardTitle"
        onClose={() => {
          select(undefined);
          if (milestones.some((m) => "#" + m.id === location.hash))
            history.replaceState(
              history.state,
              "",
              location.pathname + location.search + groupHash(category),
            );
        }}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        {active && (
          <div data-kind={active.group}>
            <div className="badgeTop">
              <i>
                <Award />
              </i>
              <span>{active.kind}</span>
              <button
                aria-label="Close details"
                onClick={() => ref.current?.close()}
              >
                <X />
              </button>
            </div>
            <h2 id="awardTitle">{active.title}</h2>
            <strong>
              {[active.issuer, active.date].filter(Boolean).join(" · ")}
            </strong>
            <p>{active.note}</p>
            {active.code && (
              <div className="idLine">
                <div>
                  Credential ID<code>{active.code}</code>
                </div>
                <button
                  aria-label="Copy credential ID"
                  onClick={() => copy(active.code!, "ID copied")}
                >
                  <Copy size={18} />
                </button>
              </div>
            )}
            <div className="awardLinks">
              {active.related && (
                <a href={active.related[1]}>
                  {active.related[0]} <ArrowUpRight size={17} />
                </a>
              )}
              {issuerLink(active) && (
                <a href={issuerLink(active)}>
                  Check ID with issuer <ArrowUpRight size={17} />
                </a>
              )}
              {active.resume ? (
                <a href="/resume.pdf">
                  View Resume <ArrowUpRight size={17} />
                </a>
              ) : (
                <a href={active.group === "Learning" ? licenses : linkedin}>
                  {active.group === "Learning"
                    ? "LinkedIn certifications"
                    : "LinkedIn profile"}{" "}
                  <ArrowUpRight size={17} />
                </a>
              )}
              <button onClick={() => copy(location.href, "Link copied")}>
                <Link2 size={17} /> Copy link
              </button>
            </div>
            <span role="status">{status}</span>
          </div>
        )}
      </dialog>
    </section>
  );
}
