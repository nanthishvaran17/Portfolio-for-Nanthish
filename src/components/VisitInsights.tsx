"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
const groups: Record<string, string> = {
  "/": "home",
  "/projects": "projects",
  "/profile": "profile",
  "/security": "security",
  "/blog": "writing",
  "/releases": "releases",
};
export default function VisitInsights() {
  const path = usePathname();
  const [enabled, set] = useState(false),
    [blocked, block] = useState(false);
  useEffect(() => {
    const optOut =
      navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl === true;
    block(optOut);
    try {
      set(!optOut && sessionStorage.getItem("count-views") === "yes");
    } catch {}
  }, []);
  useEffect(() => {
    const section = groups[path];
    if (!enabled || !section || !Object.hasOwn(groups, path)) return;
    const timer = setTimeout(() => {
      fetch("/api/visit", {
        method: "POST",
        body: section,
        referrerPolicy: "no-referrer",
        credentials: "omit",
        keepalive: true,
      }).catch(() => {});
    }, 500);
    return () => clearTimeout(timer);
  }, [enabled, path]);
  return (
    <div className="insights">
      <label>
        <input
          type="checkbox"
          disabled={blocked}
          checked={enabled}
          onChange={(e) => {
            const allowed = e.target.checked;
            set(allowed);
            try {
              if (allowed) sessionStorage.setItem("count-views", "yes");
              else sessionStorage.removeItem("count-views");
            } catch {}
          }}
        />
        {blocked
          ? "Page counts disabled by your browser"
          : "Allow page counts in this tab"}
      </label>
      <p>
        Optional and off by default. The site logs the page category only,
        without names, identifiers, search terms or form data. The hosting
        provider handles normal request metadata. Uncheck to stop future counts.
      </p>
    </div>
  );
}
