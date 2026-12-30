"use client";
import { useState, useRef, useEffect } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { getAudioEnabled } from "@/utils/audio";
export default function CommandPalette({
  onTriggerMatrix,
  onToggleSound,
}: {
  onTriggerMatrix: () => void;
  onToggleSound: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, set] = useState("");
  const [sound, update] = useState(false);
  function show() {
    set("");
    update(getAudioEnabled());
    dialog.current?.showModal();
  }
  useEffect(() => {
    function shortcut(e: KeyboardEvent) {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== "j") return;
      if (document.querySelector("dialog[open]") && !dialog.current?.open)
        return;
      e.preventDefault();
      if (dialog.current?.open) dialog.current.close();
      else show();
    }
    window.addEventListener("keydown", shortcut);
    return () => window.removeEventListener("keydown", shortcut);
  }, []);
  const links = [
    ["About me", "/journey"],
    ["Skills & tools", "#skills"],
    ["Projects", "/projects"],
    ["Education", "/profile"],
    ["Certifications", "/credentials"],
    ["Achievements", "/credentials#innovation"],
  ];
  const actions = [
    ["Matrix rain", onTriggerMatrix],
    [sound ? "Turn sound off" : "Turn sound on", onToggleSound],
  ] as const;
  const match = (label: string) =>
    label.toLowerCase().includes(query.trim().toLowerCase());
  const close = () => dialog.current?.close();
  return (
    <>
      <button onClick={show} aria-haspopup="dialog" aria-label="Commands">
        <Search size={17} /> Commands <kbd>Ctrl / ⌘ J</kbd>
      </button>
      <dialog
        className="finder studioCommands"
        ref={dialog}
        aria-label="Studio commands"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        onKeyDown={(e) => {
          const items = Array.from(
            dialog.current!.querySelectorAll<HTMLElement>(
              "input,.found a,.found button",
            ),
          );
          const i = items.indexOf(document.activeElement as HTMLElement);
          if (i < 0 || e.nativeEvent.isComposing) return;
          if (e.key === "Enter" && i === 0) {
            e.preventDefault();
            items[1]?.click();
          }
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            items[
              (i + (e.key === "ArrowDown" ? 1 : -1) + items.length) %
                items.length
            ].focus();
          }
        }}
      >
        <div>
          <div className="row">
            <Search size={18} />
            <input
              aria-label="Find a command"
              placeholder="Find a command"
              value={query}
              onChange={(e) => set(e.target.value)}
            />
            <button onClick={close} aria-label="Close commands">
              <X />
            </button>
          </div>
          <div className="found">
            {links
              .filter(([name]) => match(name))
              .map(([name, href]) => (
                <a key={name} href={href} onClick={close}>
                  {name}
                  <ArrowRight size={16} />
                </a>
              ))}
            {actions
              .filter(([name]) => match(name))
              .map(([name, fn]) => (
                <button
                  key={name}
                  onClick={() => {
                    close();
                    fn();
                  }}
                >
                  {name}
                  <ArrowRight size={16} />
                </button>
              ))}
            {![...links, ...actions].some(([name]) => match(name)) && (
              <p>No matches. Try “skills” or “sound”.</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
