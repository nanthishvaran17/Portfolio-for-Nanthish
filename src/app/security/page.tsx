import Decisions from "./Decisions";
export const metadata = {
  alternates: {
    canonical: "/security",
    types: { "application/rss+xml": "/feed.xml" },
  },
  title: "Security decisions | Nanthish S",
  description:
    "Try three sample scenarios about privacy, data integrity and transparent wage records.",
};
export default function Security() {
  return (
    <main className="wrap fieldNotes">
      <a href="/projects">← All projects</a>
      <h1>Security decisions</h1>
      <p>
        What happens when the network fails, a mentor switches students or a
        payment is disputed? Change one input to see what I would show the user.
      </p>
      <Decisions />
      <a href="/systems">Replay the engineering flow →</a>
    </main>
  );
}
