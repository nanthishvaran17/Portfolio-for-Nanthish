import Architecture from "@/components/Architecture";
import { askAbout } from "@/data/demos";
export const metadata = {
  openGraph: {
    title: "Career & Education Advisor",
    images: ["/share/career-advisory"],
  },
  twitter: { card: "summary_large_image", images: ["/share/career-advisory"] },
  alternates: {
    canonical: "/projects/career-advisory",
    types: { "application/rss+xml": "/feed.xml" },
  },
  title: "Career & Education Advisor | Nanthish S",
};
export default function Study() {
  return (
    <main className="wrap study">
      <a href="/#projects">← Selected projects</a>
      <h1>Career & Education Advisor</h1>
      <p>First prize in AI for Education · Innovation Day 2026</p>
      <p>
        On my resume this project appears as AI-Based One-Stop Career Advisory
        System. The follow-up app is KalviNext.
      </p>
      <h2>The problem</h2>
      <p>
        A student who enjoys programming might be interested in several careers.
        A list of jobs leaves them with two questions. Which path fits my
        skills, and how can I afford the training?
      </p>
      <h2>One student journey</h2>
      <p>
        My team brought career recommendations, an aptitude test and a
        scholarship finder into one application. Students create a profile and
        record their interests. They can then explore suggested careers, check
        their aptitude and look for financial support.
      </p>
      <Architecture slug="career-advisory" />
      <h2>How we built it</h2>
      <p>
        We used React for the student dashboard, Node.js for the application
        logic and SQLite for storage. The recommendation module uses profile
        information to suggest careers. A chatbot helps students ask follow-up
        questions.
      </p>
      <p>
        <a href="/releases">Explore KalviNext 2.1, the follow-up app →</a>
      </p>
      <h2>What I learned</h2>
      <p>
        A useful recommendation needs a next step. Connecting the suggestion to
        an assessment or a scholarship search gives students something they can
        do immediately.
      </p>
      <br />
      <a href="/projects#try-career">Try the career demo ↗</a>
      <br />
      <a href={askAbout("Career & Education Advisor")}>
        Discuss this project ↗
      </a>
    </main>
  );
}
