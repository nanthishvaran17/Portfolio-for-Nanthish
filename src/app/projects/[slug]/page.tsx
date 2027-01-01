import Architecture from "@/components/Architecture";
import { askAbout } from "@/data/demos";
import { notFound } from "next/navigation";
import Link from "next/link";
import { stories, sourceRoot } from "@/data/stories";
import { ArrowLeft, ArrowRight, Github, Play } from "lucide-react";
import ProjectLab from "@/components/ProjectLab";
export const generateStaticParams = () => stories.map(({ slug }) => ({ slug }));
type Props = { params: { slug: string } };
export function generateMetadata({ params }: Props) {
  const item = stories.find((s) => s.slug === params.slug);
  return {
    openGraph: {
      title: item?.name,
      description: item?.intro,
      images: ["/share/" + params.slug],
    },
    twitter: { card: "summary_large_image", images: ["/share/" + params.slug] },
    alternates: { canonical: "/projects/" + params.slug },
    title: item ? item.name + " | Nanthish S" : "Project not found",
    description: item?.intro,
  };
}
export default function Story({ params }: Props) {
  const index = stories.findIndex((s) => s.slug === params.slug);
  if (index < 0) notFound();
  const item = stories[index],
    next = stories[(index + 1) % stories.length];
  return (
    <main className="folio wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: item.name,
            description: item.intro,
            codeRepository: "https://github.com/nanthishvaran17/" + item.repo,
          }),
        }}
      />
      <Link className="back" href="/projects">
        <ArrowLeft size={17} />
        All projects
      </Link>
      <div className="editorial">
        <div>
          <span className="kicker">{item.name}</span>
          <h1>{item.headline}</h1>
          <p>{item.intro}</p>
        </div>
        <aside>
          <span className="kicker">My role</span>
          <b>{item.role}</b>
          <div className="stack">
            {item.tools.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          <a href={sourceRoot + item.repo}>
            <Github size={17} />
            Source code
          </a>
          <a href={askAbout(item.name)}>Discuss this project ↗</a>
          <a href="#projects">
            <Play size={17} />
            Try the demo
          </a>
        </aside>
      </div>
      <Architecture slug={item.slug} />
      <ol className="process">
        {item.steps.map(([title, body], i) => (
          <li key={title}>
            <span>0{i + 1}</span>
            <h2>{title}</h2>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <section className="reflection">
        <span className="kicker">Design decision</span>
        <p>{item.lesson}</p>
      </section>
      <section id="projects" className="blockSection">
        <h2>Try it yourself</h2>
        <p>{item.prompt}</p>
        <ProjectLab fixed={index} />
      </section>
      <Link href={"/projects/" + next.slug} className="nextStory">
        Next project · {next.name} <ArrowRight />
      </Link>
      <div className="roleRoutes">
        <a href="/security">Test a security decision →</a>
        <a href="/releases">Apps &amp; releases →</a>
      </div>
    </main>
  );
}
