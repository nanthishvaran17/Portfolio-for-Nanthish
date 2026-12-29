import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { stories } from "@/data/stories";
import ProjectLibrary from "@/components/ProjectLibrary";
export const metadata = { title: "Project library | Nanthish S" };
export default function Work() {
  return (
    <main className="folio wrap">
      <span className="kicker">Engineering portfolio</span>
      <h1>From problem to product.</h1>
      <p>
        Explore three interactive case studies, or search the full collection by
        skill and purpose.
      </p>
      <a className="back" href="/projects/career-advisory">
        Innovation Day winner · Career &amp; Education Advisor →
      </a>
      <div className="caseList">
        {stories.map((s, i) => (
          <Link key={s.id} href={"/projects/" + s.slug}>
            <span>
              0{i + 1} / {s.sector}
            </span>
            <h2>{s.name}</h2>
            <p>{s.headline}</p>
            <b>
              Read case study <ArrowUpRight size={18} />
            </b>
          </Link>
        ))}
      </div>
      <section className="blockSection">
        <ProjectLibrary />
      </section>
    </main>
  );
}
