"use client";
import { useEffect, useState } from "react";
import { Mail, Plane } from "lucide-react";
const cities = [
  ["Dubai", "UAE", "Asia/Dubai"],
  ["New York", "US", "America/New_York"],
  ["Chicago", "US", "America/Chicago"],
  ["Denver", "US", "America/Denver"],
  ["San Francisco", "US", "America/Los_Angeles"],
];
function format(date: Date, zone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short",
  }).format(date);
}
export default function Meeting() {
  const [city, choose] = useState(0);
  const [day, change] = useState("");
  const [hour, set] = useState("19:00");
  const [today, start] = useState("");
  useEffect(() => {
    const india = new Date(Date.now() + 330 * 60000);
    start(india.toISOString().slice(0, 10));
    change(new Date(india.getTime() + 86400000).toISOString().slice(0, 10));
  }, []);
  const [place, country, zone] = cities[city];
  const date = new Date(day + "T" + hour + "+05:30");
  const valid =
    day &&
    hour &&
    day >= today &&
    Number.isFinite(date.getTime()) &&
    date.getTime() > Date.now();
  const remote = valid ? format(date, zone) : "";
  const local = valid ? format(date, "Asia/Kolkata") : "";
  return (
    <section id="meeting" className="meetingBox">
      <small>India · UAE · US</small>
      <h2>Suggest a time to talk</h2>
      <p>
        I’m based in Tamil Nadu. Choose a date and time in India to see when we
        could speak in your city.
      </p>
      <div className="meetingFields">
        <label>
          Your city
          <select value={city} onChange={(e) => choose(+e.target.value)}>
            {cities.map(([c, r], i) => (
              <option key={c} value={i}>
                {c}, {r}
              </option>
            ))}
          </select>
        </label>
        <label>
          Date in India
          <input
            type="date"
            value={day}
            min={today}
            onChange={(e) => change(e.target.value)}
          />
        </label>
        <label>
          Time in India
          <input
            type="time"
            value={hour}
            onChange={(e) => set(e.target.value)}
          />
        </label>
      </div>
      <div aria-live="polite">
        {valid ? (
          <div className="flightCard" key={city}>
            <div>
              <b>Erode, India</b>
              {local}
            </div>
            <span aria-hidden="true">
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
          <p>Choose a future date and time.</p>
        )}
      </div>
      {valid && (
        <a
          className="suggestMeeting"
          href={
            "mailto:nanthishvaran17@gmail.com?subject=" +
            encodeURIComponent("Meeting request · " + place) +
            "&body=" +
            encodeURIComponent(
              "Hi Nanthish,\n\nWould you be available for a call?\nErode, India — " +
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
      )}
      <p>Times are suggestions. I’ll confirm by email.</p>
    </section>
  );
}
