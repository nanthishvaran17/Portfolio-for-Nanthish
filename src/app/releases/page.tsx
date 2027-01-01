import Image from "next/image";
import { builds } from "@/data/builds";
import { projects } from "@/data/projects";
import { collectionHash } from "@/data/collection";
import { ArrowUpRight } from "lucide-react";
export const metadata = {
  alternates: {
    canonical: "/releases",
    types: { "application/rss+xml": "/feed.xml" },
  },
  title: "Apps & releases | Nanthish S",
  description:
    "Browse selected builds, their GitHub documentation and project stories.",
};
export default function Builds() {
  return (
    <main className="wrap fieldNotes">
      <a href="/projects">← All projects</a>
      <h1>Apps &amp; releases</h1>
      <p>
        Selected builds from my projects. Open GitHub for the source,
        installation notes and available downloads.
      </p>
      <div className="buildGrid">
        {builds.map(([repo, title, v, description, path]) => {
          const url = "https://github.com/nanthishvaran17/" + repo;
          const name = projects.find((p) => p[0] === repo)![1];
          return (
            <article key={repo} id={repo}>
              <span className="kicker">Version {v}</span>
              <h2>{title}</h2>
              <p>{description}</p>
              {(repo === "cybertrack-nexus" || repo === "Mestri-Ledger") && (
                <details className="appShot">
                  <summary>Preview app screen</summary>
                  <Image
                    src={
                      repo === "cybertrack-nexus" ? "/nexus.png" : "/mestri.png"
                    }
                    alt={title + " sample app screen"}
                    width={235}
                    height={490}
                  />
                </details>
              )}
              <div>
                <a href={url + path}>
                  {path.includes("apk")
                    ? "APK on GitHub"
                    : path
                      ? "Release notes"
                      : "Repository"}{" "}
                  <ArrowUpRight size={16} />
                </a>
                <a href={"/projects" + collectionHash(name)}>Project →</a>
              </div>
            </article>
          );
        })}
      </div>
      <a href="/security">Explore the decisions behind these apps →</a>
    </main>
  );
}
