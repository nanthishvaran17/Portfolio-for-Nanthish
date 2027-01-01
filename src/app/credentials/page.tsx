import Honors from "@/components/Honors";
import { licenses } from "@/data/milestones";
export const metadata = {alternates:{canonical:"/credentials",types:{"application/rss+xml":"/feed.xml"}},
  title: "Awards, leadership & credentials | Nanthish S",
  description:
    "Explore my team awards, IEEE work, technical courses, projects and competitions.",
};
export default function Credentials() {
  return (
    <main className="folio wrap">
      <span className="kicker">Nanthish S · Selected milestones</span>
      <h1>Awards & learning.</h1>
      <p>
        Explore my team projects, coursework and IEEE chapter work. Open a card
        for dates, credential IDs where available and related projects.
      </p>
      <a className="back" href="/desk#awards">
        Credential wall and issuer links ↗
      </a>
      <Honors />
      <a className="nextStory" href={licenses}>
        Licenses & certifications on LinkedIn ↗
      </a>
      <a className="back" href="/resume.pdf">
        Resume ↗
      </a>
    </main>
  );
}
