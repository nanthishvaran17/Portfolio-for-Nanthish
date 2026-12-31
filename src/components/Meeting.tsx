"use client";
import { useState, useEffect } from "react";
import { Mail, Plane, CalendarPlus } from "lucide-react";
const cities = [
  ["Dubai", "UAE", "Asia/Dubai"],
  ["New York", "US", "America/New_York"],
  ["Chicago", "US", "America/Chicago"],
  ["Denver", "US", "America/Denver"],
  ["San Francisco", "US", "America/Los_Angeles"],
];
const india = "Asia/Kolkata";
const minute = 60000;
const dayMs = 1440 * minute;
function wall(ms: number, zone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(ms);
  const at = (type: string) => parts.find((p) => p.type === type)!.value;
  return (
    at("year") +
    "-" +
    at("month") +
    "-" +
    at("day") +
    "T" +
    at("hour") +
    ":" +
    at("minute")
  );
}
// Probe the offsets on both sides of a clock change. Round-trip each candidate
// so skipped times have no matches and repeated times have two.
function candidates(value: string, zone: string) {
  const ms = Date.parse(value + ":00Z");
  if (!Number.isFinite(ms)) return [];
  const instants = [ms - dayMs, ms + dayMs].map(
    (probe) => ms + probe - Date.parse(wall(probe, zone) + ":00Z"),
  );
  return instants
    .filter((t, i) => instants.indexOf(t) === i && wall(t, zone) === value)
    .sort((a, b) => a - b);
}
function format(ms: number, zone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(ms);
}
function calendar(ms: number, duration: number) {
  const utc = (v: number) =>
    new Date(v).toISOString().replace(/[-:]/g, "").slice(0, 15) + "Z";
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Nanthish S//Meeting planner//EN",
    "BEGIN:VEVENT",
    "UID:" + utc(ms) + "-" + duration + "@nanthishvaran.me",
    "DTSTAMP:" + utc(Date.now()),
    "DTSTART:" + utc(ms),
    "DTEND:" + utc(ms + duration * minute),
    "SUMMARY:Proposed call with Nanthish S",
    "STATUS:TENTATIVE",
    "DESCRIPTION:Please confirm by email with nanthishvaran17@gmail.com.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ];
  const url = URL.createObjectURL(
    new Blob([lines.join("\r\n")], { type: "text/calendar;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "Nanthish-proposed-call.ics";
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
export default function Meeting() {
  const [city, choose] = useState(0),
    [localMode, mode] = useState(false),
    [day, change] = useState(""),
    [hour, set] = useState("19:00"),
    [now, refresh] = useState(0),
    [fold, resolve] = useState(-1),
    [length, duration] = useState(30);
  useEffect(() => {
    const tick = () => refresh(Date.now());
    tick();
    change(wall(Date.now() + dayMs, india).slice(0, 10));
    const timer = setInterval(tick, 15000);
    window.addEventListener("focus", tick);
    return () => {
      clearInterval(timer);
      window.removeEventListener("focus", tick);
    };
  }, []);
  const [place, country, zone] = cities[city];
  const base = localMode ? zone : india;
  const options = day && hour ? candidates(day + "T" + hour, base) : [];
  const instant = options.length === 1 ? options[0] : options[fold];
  const valid = !!instant && instant > now;
  const remote = valid ? format(instant, zone) : "",
    local = valid ? format(instant, india) : "";
  function switchClock(next: boolean) {
    if (next === localMode) return;
    if (instant) {
      const target = next ? zone : india;
      const v = wall(instant, target);
      change(v.slice(0, 10));
      set(v.slice(11));
      resolve(candidates(v, target).indexOf(instant));
    } else resolve(-1);
    mode(next);
  }
  return (
    <section id="meeting" className="meetingBox">
      <small>India · UAE · US</small>
      <h2>Suggest a time to talk</h2>
      <p>
        Choose a city and enter a time on either clock. Switch clocks to see the
        same moment in the other time zone.
      </p>
      <div className="callChoice" role="group" aria-label="Enter time in">
        <button aria-pressed={!localMode} onClick={() => switchClock(false)}>
          India time
        </button>
        <button aria-pressed={localMode} onClick={() => switchClock(true)}>
          {place} time
        </button>
      </div>
      <div className="meetingFields">
        <label>
          Your city
          <select
            value={city}
            onChange={(e) => {
              choose(+e.target.value);
              resolve(-1);
            }}
          >
            {cities.map(([c, r], i) => (
              <option key={c} value={i}>
                {c}, {r}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date in {localMode ? place : "India"}
          <input
            type="date"
            value={day}
            min={now ? wall(now, base).slice(0, 10) : undefined}
            onChange={(e) => {
              change(e.target.value);
              resolve(-1);
            }}
          />
        </label>
        <label>
          Time in {localMode ? place : "India"}
          <input
            type="time"
            value={hour}
            onChange={(e) => {
              set(e.target.value);
              resolve(-1);
            }}
          />
        </label>
      </div>
      {options.length === 2 && (
        <div className="callChoice" role="group" aria-label="Repeated hour">
          <strong>This time occurs twice. Choose one.</strong>
          {options.map((v, i) => (
            <button
              key={v}
              aria-pressed={fold === i}
              disabled={v <= now}
              onClick={() => resolve(i)}
            >
              {format(v, zone)}
            </button>
          ))}
        </div>
      )}
      <div aria-live="polite">
        {valid ? (
          <div className="flightCard" key={city}>
            <div>
              <b>Erode, India</b>
              {local}
            </div>
            <span aria-hidden>
              <Plane size={21} />
            </span>
            <div>
              <b>
                {place}, {country}
              </b>
              {remote}
            </div>
          </div>
        ) : (
          <p>
            {day && hour && !options.length
              ? "The clocks skip this time. Choose another time."
              : options.length === 2 && fold === -1
                ? "Select the first or second occurrence."
                : "Choose a future date and time."}
          </p>
        )}
      </div>
      {valid && (
        <>
          <div className="callChoice" role="group" aria-label="Call length">
            {[15, 30, 45, 60].map((n) => (
              <button
                key={n}
                aria-pressed={length === n}
                onClick={() => duration(n)}
              >
                {n} min
              </button>
            ))}
          </div>
          <div className="callChoice">
            <a
              className="suggestMeeting"
              href={
                "mailto:nanthishvaran17@gmail.com?subject=" +
                encodeURIComponent("Meeting request · " + place) +
                "&body=" +
                encodeURIComponent(
                  "Hi Nanthish,\n\nWould you be available for a " +
                    length +
                    "-minute call?\nErode, India — " +
                    local +
                    "\n" +
                    place +
                    " — " +
                    remote +
                    "\n\nI’d like to discuss ",
                )
              }
            >
              <Mail size={17} /> Draft an email
            </a>
            <button onClick={() => calendar(instant, length)}>
              <CalendarPlus size={17} /> Save calendar hold
            </button>
          </div>
        </>
      )}
      <p>
        Saving a calendar file doesn’t send an invitation. Please email me to
        confirm the call.
      </p>
    </section>
  );
}
