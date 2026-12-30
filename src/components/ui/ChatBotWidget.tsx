"use client";
import { useRef, useState } from "react";
import { ArrowUpRight, MessageCircle, Send, X } from "lucide-react";
import { demos } from "@/data/demos";

const answers = [
  {
    label: "Tracker",
    match: /tracker|leetcode|attendance/,
    text: "I led the three-person team that built Nandha LeetCode Tracker. The demo shows how a delayed result stays pending.",
    link: "Try attendance verification",
    href: "/projects#try-tracker",
  },
  {
    label: "Careers",
    match: /career|advis|scholarship/,
    text: "Our Career & Education Advisor connects interests, aptitude tests and scholarships. Our team won first prize in AI for Education at Innovation Day 2026.",
    link: "Try the career advisor",
    href: "/projects#try-career",
  },
  {
    label: "Wages",
    match: /wage|mestri|ledger|tamil|pay|சம்பள/,
    text: "Mestri Ledger helps construction crews check wages after advances and payments. Try changing the number of shifts.",
    link: "Try the wage demo",
    href: "/projects#try-ledger",
  },
  {
    label: "Nexus",
    match: /nexus|cybertrack|mentor/,
    text: "CyberTrack Nexus brings together student progress across four platforms. The example shows how mentor notes stay private.",
    link: "Compare roles",
    href: "/projects#try-nexus",
  },
  {
    label: "Hiring",
    match: /intern|hire|hiring|contact|available|email|job/,
    text: "For internship opportunities, email nanthishvaran17@gmail.com with the role, location and start date. My recruiter brief includes my résumé and project experience.",
    link: "Read my recruiter brief",
    href: "/profile",
  },
  {
    label: "Skills",
    match: /security|skill|tool|linux|python|stack/,
    text: "I study cybersecurity at Nandha Engineering College. My projects use Python, React and PostgreSQL. I’ve also worked with Linux and network security tools.",
    link: "View my skills",
    href: "/studio#skills",
  },
  {
    label: "Awards",
    match: /award|ieee|event|certificate|credential|prize/,
    text: "My milestones include Innovation Day, IEEE student leadership and coursework. Open a milestone to see dates and project links.",
    link: "Browse milestones",
    href: "/credentials",
  },
  {
    label: "Résumé",
    match: /résumé|resume|cv/,
    text: "My résumé is available as a PDF.",
    link: "Open résumé",
    href: "/resume.pdf",
  },
  {
    label: "Projects",
    match: /project|demo|app/,
    text:
      "Explore " +
      demos.length +
      " interactive demos or search my project library by technology.",
    link: "Browse projects",
    href: "/projects",
  },
];
const other = {
  text: "I couldn’t match that question. Try one of the topics above, or send me a message.",
  href: "#message",
  link: "Go to the contact form",
};
export default function ChatBotWidget() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [answer, show] = useState<typeof other | null>(null);
  return (
    <div className="faqLauncher">
      <button
        className="row copy"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <MessageCircle size={19} />
        Ask about my work
      </button>
      <dialog
        className="localFAQ"
        ref={dialog}
        aria-labelledby="faqTitle"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div>
          <div className="drawerHeading">
            <strong id="faqTitle">Ask about my work</strong>
            <button
              aria-label="Close FAQ"
              onClick={() => dialog.current?.close()}
            >
              <X size={20} />
            </button>
          </div>
          <p>
            Choose a topic or type a question. Answers come from this site. Your
            question stays in this browser.
          </p>
          <div className="faqTopics">
            {answers.map((a) => (
              <button
                key={a.label}
                aria-pressed={a === answer}
                onClick={() => {
                  show(a);
                  setQuery("");
                }}
              >
                {a.label}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim())
                show(
                  answers.find((a) => a.match.test(query.toLowerCase())) ??
                    other,
                );
            }}
          >
            <input
              aria-label="Ask a question"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="What did you build?"
              maxLength={220}
            />
            <button aria-label="Send question" disabled={!query.trim()}>
              <Send size={19} />
            </button>
          </form>
          <div role="status">
            {answer && (
              <section>
                <p>{answer.text}</p>
                <a href={answer.href} onClick={() => dialog.current?.close()}>
                  {answer.link}
                  <ArrowUpRight size={17} />
                </a>
              </section>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
