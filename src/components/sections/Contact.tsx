"use client";
import { linkedin } from "@/data/milestones";
import { projects } from "@/data/projects";
import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Copy,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
  Users,
  LoaderCircle,
  ContactRound,
} from "lucide-react";
import { playKeyPress, playSuccess, playAlert } from "@/utils/audio";
import "./postcard.css";

const address = "nanthishvaran17@gmail.com";

const github = "https://github.com/nanthishvaran17";
const vcard =
  "data:text/vcard;charset=utf-8," +
  encodeURIComponent(
    [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:S;Nanthish;;;",
      "FN:Nanthish S",
      "EMAIL;TYPE=INTERNET:" + address,
      "URL:" + linkedin,
      "URL:" + github,
      "END:VCARD",
      "",
    ].join("\r\n"),
  );
const topics = [
  {
    title: "Say hello",
    icon: MessageCircle,
    subject: "Hello Nanthish",
    prompt: "What caught your eye in my work?",
    link: "Explore projects",
    href: "/projects",
    color: "#125eda",
  },
  {
    title: "Hiring",
    icon: BriefcaseBusiness,
    subject: "Internship opportunity",
    prompt: "What’s the role, where is it based and when does it start?",
    link: "Recruiter brief",
    href: "/profile",
    color: "#6842c6",
  },
  {
    title: "Build",
    icon: Users,
    subject: "Project collaboration",
    prompt: "Who are we building for, and what would you like me to work on?",
    link: "Try my demos",
    href: "/labs",
    color: "#00756c",
  },
  {
    title: "Campus",
    icon: GraduationCap,
    subject: "Student workshop",
    prompt: "Tell me about your campus, audience and preferred workshop date.",
    link: "My journey",
    href: "/journey",
    color: "#ad4160",
  },
];
export default function Contact({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const Title = standalone ? "h1" : "h2";
  const [index, choose] = useState(0);
  const topic = topics[index];
  const [subject, setSubject] = useState(topic.subject);
  const [project, setProject] = useState("");
  useEffect(() => {
    const name = new URLSearchParams(location.search).get("project");
    if (name && projects.some((p) => p[1] === name)) {
      setProject(name);
      choose(2);
      setSubject("About " + name);
    }
  }, []);
  const [message, write] = useState("");
  const [status, set] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [copy, notify] = useState("");
  const reset = useRef<ReturnType<typeof setTimeout>>();
  const busy = status === "sending";
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(address);
      notify("Email copied");
    } catch {
      notify("Select the email address to copy it manually.");
    }
    clearTimeout(reset.current);
    reset.current = setTimeout(() => notify(""), 3500);
  }
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    set("sending");
    playKeyPress();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("https://formsubmit.co/ajax/" + address, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: String(data.get("name")).trim(),
          email: data.get("email"),
          subject: subject.trim() || topic.subject,
          message: message.trim(),
          topic: topic.title,
        }),
        signal: controller.signal,
      });
      if (!response.ok || String((await response.json()).success) !== "true")
        throw Error();
      form.reset();
      write("");
      setSubject(topic.subject);
      set("success");
      playSuccess();
    } catch {
      set("error");
      playAlert();
    } finally {
      clearTimeout(timeout);
    }
  }
  const mailto =
    "mailto:" +
    address +
    "?subject=" +
    encodeURIComponent(subject || topic.subject) +
    "&body=" +
    encodeURIComponent(message);
  return (
    <div
      className="postcard"
      style={{ "--accent": topic.color } as React.CSSProperties}
    >
      <div className="sender">
        <div className="airmail">
          <svg viewBox="0 0 430 150" aria-hidden="true">
            <path
              className="flightline"
              d="M-5 113C112 164 152 10 77 51S108 181 256 75"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="6 7"
            />
            <g key={index} className="paperjet">
              <path
                fill="var(--accent)"
                d="M209 55 386 8 300 133 273 83 245 111 247 74Z"
              />
              <path fill="#94c4ff" d="M209 55 386 8 247 74Z" />
              <path fill="#4a86f3" d="M247 74 386 8 263 85 245 111Z" />
              <path fill="#fff" d="M263 85 386 8 267 92Z" />
              <path fill="#102880" d="M245 111 263 85 271 94Z" />
            </g>
          </svg>
        </div>
        <span className="hello">
          <span lang="ta">வணக்கம்</span> · Nanthish S
        </span>
        <Title>
          Let’s <em>talk.</em>
        </Title>
        <p>
          Have a role in mind, a campus event coming up or a problem we could
          solve together?
        </p>
        <div className="address">
          <a href={"mailto:" + address}>{address}</a>
          <button aria-label="Copy email" onClick={copyEmail}>
            {copy === "Email copied" ? <Check /> : <Copy />}
          </button>
        </div>
        <span className="copyNotice" role="status">
          {copy}
        </span>
        <div className="channels">
          <a href={linkedin}>
            <Linkedin />
            LinkedIn
          </a>
          <a href={github}>
            <Github />
            GitHub
          </a>
          <a href={vcard} download="Nanthish-S.vcf">
            <ContactRound />
            Save contact
          </a>
          <a href="/resume.pdf" download>
            <Download />
            Resume
          </a>
        </div>
      </div>
      <form id="message" className="composer" onSubmit={submit}>
        {status === "success" ? (
          <div className="receipt" role="status">
            <Check />
            <strong>Thanks for reaching out!</strong>
            <p>FormSubmit accepted your message.</p>
            <button type="button" onClick={() => set("idle")}>
              Write another message
            </button>
          </div>
        ) : (
          <fieldset disabled={busy}>
            <legend>What’s on your mind?</legend>
            <div className="intent">
              {topics.map(({ title, icon: Icon }, i) => (
                <button
                  key={title}
                  type="button"
                  aria-pressed={index === i}
                  onClick={() => {
                    choose(i);
                    if (
                      subject === topic.subject ||
                      subject === "About " + project ||
                      !subject.trim()
                    )
                      setSubject(
                        i === 2 && project
                          ? "About " + project
                          : topics[i].subject,
                      );
                    playKeyPress();
                  }}
                >
                  <Icon />
                  {title}
                </button>
              ))}
            </div>
            <div className="fields">
              <label>
                Name
                <input
                  name="name"
                  required
                  pattern=".*\S.*"
                  autoComplete="name"
                  placeholder="Your name"
                  maxLength={90}
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  maxLength={254}
                />
              </label>
            </div>
            <label>
              Subject
              <input
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                maxLength={120}
              />
            </label>
            <label>
              Message
              <textarea
                required
                rows={4}
                name="message"
                value={message}
                onChange={(e) => {
                  write(e.target.value);
                  e.target.setCustomValidity(
                    e.target.value.trim() ? "" : "Please enter a message.",
                  );
                }}
                placeholder={topic.prompt}
                maxLength={1200}
              />
            </label>
            <div className="promptBar">
              <a key={index} href={topic.href}>
                {topic.link}
                <ArrowUpRight />
              </a>
              <span>{message.length} / 1200</span>
            </div>
            {status === "error" && (
              <p role="alert">
                Couldn’t confirm submission. Your draft is here. Try your email
                app instead.
              </p>
            )}
            <div className="sendRow">
              <button disabled={busy} type="submit">
                {busy ? (
                  <>
                    <LoaderCircle className="animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send message
                    <Send />
                  </>
                )}
              </button>
              <a href={mailto}>
                <Mail />
                Email app
              </a>
            </div>
            <small>
              Sent via FormSubmit. Please leave out confidential details.
            </small>
          </fieldset>
        )}
      </form>
    </div>
  );
}
