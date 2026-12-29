"use client";
import { useState } from "react";
import { Printer, Link2, ArrowLeft } from "lucide-react";
export default function ProfileTools() {
  const [status, set] = useState("Copy link");
  return (
    <div className="toolsRow">
      <a className="row" href="/">
        <ArrowLeft size={17} /> Portfolio
      </a>
      <button
        className="row"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(location.href);
            set("Copied");
          } catch {
            set("Copy URL from browser");
          }
        }}
      >
        <Link2 size={17} />
        <span aria-live="polite">{status}</span>
      </button>
      <button className="row" onClick={() => window.print()}>
        <Printer size={17} />
        Print / Save PDF
      </button>
    </div>
  );
}
