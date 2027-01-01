import Decisions from "@/components/Decisions";
import ProjectLab from "@/components/ProjectLab";
export const metadata = {alternates:{canonical:"/labs",types:{"application/rss+xml":"/feed.xml"}}, title: "Student lab | Nanthish S" };
export default function Lab() {
  return (
    <main className="folio wrap">
      <span className="kicker">For students</span>
      <h1>Learn by changing one thing.</h1>
      <p>
        Choose a demo, predict the result and change one input. Open the
        exercise below each demo to check your thinking. Everything here uses
        sample data.
      </p>
      <a className="back" href="/systems">
        Follow a decision step by step →
      </a>
      <section className="blockSection" id="projects">
        <ProjectLab />
      </section>
      <Decisions />
      <a className="nextStory" href="/projects">
        Explore the project code and case studies →
      </a>
    </main>
  );
}
