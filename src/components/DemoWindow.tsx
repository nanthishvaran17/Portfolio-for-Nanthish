"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Link2, Mail, RotateCcw, X } from "lucide-react";
import { demos, askAbout } from "@/data/demos";
import { Pocket } from "./Pocket";
import { CareerPreview } from "./CareerPreview";
import "./demo.css";

export function DemoWindow() {
  const ref = useRef<HTMLDialogElement>(null);
  const [active, select] = useState(demos[0]);
  const [feedback, report] = useState("");
  const [fallback, manual] = useState("");
  const opener = useRef<HTMLElement | null>(null);
  const before = useRef("");
  const [revision, reset] = useState(0);
  const demo = active.id;
  useEffect(() => {
    const dialog = ref.current!;
    function sync() {
      const item = demos.find((d) => location.hash === "#try-" + d.id);
      if (!item) {
        dialog.close();
        return;
      }
      select(item);
      if (!dialog.open) dialog.showModal();
    }
    function click(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button ||
        e.ctrlKey ||
        e.altKey ||
        e.metaKey ||
        e.shiftKey
      )
        return;
      const a = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#try-"]',
      );
      if (!a || !demos.some((d) => a.hash === "#try-" + d.id)) return;
      e.preventDefault();
      if (!dialog.open) {
        opener.current = a;
        before.current = location.hash;
        history.pushState({ ...history.state, demoWindow: true }, "", a.hash);
      } else history.replaceState(history.state, "", a.hash);
      sync();
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
      document.removeEventListener("click", click);
    };
  }, []);
  useEffect(() => {
    report("");
    manual("");
    if (ref.current) ref.current.scrollTop = 0;
  }, [demo]);
  function close() {
    if (history.state?.demoWindow) history.back();
    else {
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search + before.current,
      );
      ref.current?.close();
      document
        .getElementById(
          location.pathname === "/projects" ? "demos" : "projects",
        )
        ?.focus();
    }
  }
  async function share() {
    const url = location.href;
    const link = location.origin + location.pathname + location.hash;
    try {
      await navigator.clipboard.writeText(link);
      if (location.href === url) report("Demo link copied");
    } catch {
      if (location.href === url) manual(link);
    }
  }
  return (
    <dialog
      ref={ref}
      className="demoWindow"
      aria-label={active.name + " demo"}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClose={() => {
        report("");
        manual("");
        reset((n) => n + 1);
        opener.current?.focus({ preventScroll: true });
      }}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="demoBar">
        <div>
          <small>Interactive demo · Sample data</small>
          <strong aria-live="polite">{active.name}</strong>
        </div>
        <button
          aria-label="Reset example"
          title="Reset example"
          onClick={() => reset((n) => n + 1)}
        >
          <RotateCcw size={17} />
        </button>
        <button aria-label="Close demo" onClick={close}>
          <X size={20} />
        </button>
      </div>
      <div className="demoTabs">
        {demos.map((d) => (
          <a
            key={d.id}
            href={"#try-" + d.id}
            aria-current={demo === d.id ? "true" : undefined}
          >
            {d.label}
          </a>
        ))}
      </div>
      <div className="demoBody" key={demo + revision}>
        {active.id === "career" ? (
          <CareerPreview />
        ) : (
          <Pocket current={active.app} close={close} open={() => {}} embedded />
        )}
      </div>
      <div className="demoActions">
        <a href={"/projects/" + active.slug}>
          Case study <ArrowUpRight size={16} />
        </a>
        <a href={askAbout(active.name)}>
          <Mail size={16} /> Ask me
        </a>
        <button onClick={share} aria-label="Copy demo link">
          {feedback ? <Check size={17} /> : <Link2 size={17} />}{" "}
          {feedback ? "Copied" : "Copy link"}
        </button>
      </div>
      <span role="status" className="sr-only">
        {feedback}
      </span>
      {fallback && (
        <input
          aria-label="Demo link"
          readOnly
          value={fallback}
          onFocus={(e) => e.target.select()}
        />
      )}
    </dialog>
  );
}
