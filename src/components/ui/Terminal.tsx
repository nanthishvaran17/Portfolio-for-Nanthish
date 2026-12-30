"use client";
import { useEffect, useRef, useState } from "react";
import { linkedin } from "@/data/milestones";
import { demos } from "@/data/demos";
import { playEnterPress, playKeyPress } from "@/utils/audio";
import { CornerDownLeft } from "lucide-react";
const responses: Record<string, string> = {
  help: "about · skills · projects · contact · matrix · clear",
  about:
    "I’m Nanthish S, a third-year Cyber Security student at Nandha Engineering College in Erode. I led the three-person team behind Nandha LeetCode Tracker.",
  skills:
    "Python, Java, TypeScript, SQL and Kotlin. I use React and FastAPI for web apps, and Linux and Wireshark in security labs.",
  projects: demos.map((d) => d.name).join("\n"),
  contact:
    "nanthishvaran17@gmail.com\n" +
    linkedin +
    "\nhttps://github.com/nanthishvaran17",
  sudo: "This is a portfolio simulator. Only the listed commands run here.",
  matrix: "Opening the animation. Press Escape to return.",
};
export default function Terminal({
  onTriggerMatrix,
  compact = false,
}: {
  onTriggerMatrix: () => void;
  compact?: boolean;
}) {
  const [lines, set] = useState([{ command: "help", output: responses.help }]);
  const [value, write] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [lines]);
  function run(text: string) {
    const command = text.trim().toLowerCase();
    if (!command) return;
    write("");
    playEnterPress();
    input.current?.focus();
    if (command === "clear") {
      set([]);
      return;
    }
    const output = Object.hasOwn(responses, command)
      ? responses[command]
      : 'Unknown command. Type "help" to see the options.';
    set((rows) => [...rows.slice(-49), { command, output }]);
    if (command === "matrix") onTriggerMatrix();
  }
  return (
    <section className="deskTerminal" aria-label="Portfolio terminal">
      <strong>Nanthish S · Local simulator</strong>
      <div
        role="log"
        ref={log}
        style={{ height: compact ? 160 : 235 }}
        tabIndex={0}
      >
        {lines.map(({ command, output }, i) => (
          <div key={i}>
            <strong>› {command}</strong>
            <p>{output}</p>
            {command === "projects" && (
              <a href="/projects">Open project demos ↗</a>
            )}
            {command === "contact" && <a href="/contact">Write to me ↗</a>}
          </div>
        ))}
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          run(value);
        }}
      >
        <span>›</span>
        <input
          ref={input}
          aria-label="Terminal command"
          placeholder="Type help"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={value}
          maxLength={120}
          onChange={(e) => {
            write(e.target.value);
            playKeyPress();
          }}
        />
        <button aria-label="Run command">
          <CornerDownLeft size={18} />
        </button>
      </form>
    </section>
  );
}
