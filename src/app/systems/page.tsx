import Replay from "@/components/Replay";
export const metadata = {alternates:{canonical:"/systems",types:{"application/rss+xml":"/feed.xml"}},
  title: "Engineering replay | Nanthish S",
  description:
    "Trace sample decisions in my contest tracker, CyberTrack Nexus and Mestri Ledger.",
};
export default function Systems() {
  return (
    <main className="wrap folio">
      <span className="kicker">Engineering replay · Sample data</span>
      <h1>Follow one decision.</h1>
      <p>
        Pick a project and change the input. Step through the rule I used, then
        check what the person on the other side would see.
      </p>
      <Replay />
      <a className="nextStory" href="/labs">
        Experiment with the full demos →
      </a>
    </main>
  );
}
