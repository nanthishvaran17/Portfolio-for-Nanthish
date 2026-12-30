import {
  ArrowUpRight,
  Play,
  BarChart3,
  Compass,
  Wallet,
  ShieldCheck,
} from "lucide-react";
import { demos } from "@/data/demos";
import { projects } from "@/data/projects";
import { DemoWindow } from "@/components/DemoWindow";
import WorkReel from "@/components/WorkReel";
import ProjectLibrary from "@/components/ProjectLibrary";
export const metadata = { title: "Project library | Nanthish S" };
export default function Work() {
  return (
    <main className="folio wrap">
      <span className="kicker">Nanthish S · Selected work</span>
      <h1>Try my projects.</h1>
      <p>
        Test a decision with sample data, then read how I built the project.
      </p>
      <div className="collectionShortcuts">
        <a href="#collection">Flip through the collection →</a>
        <a className="back" href="#library">
          Browse all {projects.length} projects ↓
        </a>
      </div>
      <div className="demoGrid" id="demos" tabIndex={-1}>
        {demos.map((d, i) => {
          const Icon = [BarChart3, Compass, Wallet, ShieldCheck][i];
          return (
            <article key={d.id} data-demo={d.id}>
              <div className="miniPrint" aria-hidden="true">
                <Icon size={36} />
                <strong>{["24 / 30", "1st", "₹2,500", "02"][i]}</strong>
                <small>
                  {
                    [
                      "Present",
                      "AI for Education",
                      "சம்பள பாக்கி",
                      "Access roles",
                    ][i]
                  }
                </small>
              </div>
              <div>
                <h2>{d.name}</h2>
                <p>{d.prompt}</p>
                <div className="demoLinks">
                  <a
                    href={"#try-" + d.id}
                    aria-haspopup="dialog"
                    aria-label={"Try " + d.name}
                  >
                    <Play fill="currentColor" size={13} />
                    Try demo
                  </a>
                  <a href={"/projects/" + d.slug}>
                    Case study <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <DemoWindow />
      <WorkReel />
      <section className="blockSection">
        <ProjectLibrary />
      </section>
    </main>
  );
}
