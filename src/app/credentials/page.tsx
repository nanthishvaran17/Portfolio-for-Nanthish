import Link from "next/link";
export const metadata = { title: "Skills & learning | Nanthish S" };
const courses = [
  [
    "HarvardX",
    "CS50’s Introduction to Cybersecurity",
    "Access control and privacy",
    "/projects/cybertrack-nexus",
    "Explore role-based access",
  ],
  [
    "IBM",
    "Python 101 for Data Science",
    "Python and data handling",
    "/projects?find=Python#library",
    "Find Python projects",
  ],
  [
    "NPTEL",
    "Cryptography and Network Security",
    "Network security fundamentals",
    "/blog/demystifying-jwt-security",
    "Read my notes on web tokens",
  ],
  [
    "NPTEL",
    "Renewable Energy Engineering",
    "Solar, wind and biomass energy systems",
    "/projects?find=Solar#library",
    "View the solar UI concept",
  ],
];
export default function Credentials() {
  return (
    <main className="folio wrap">
      <span className="kicker">Skills & learning</span>
      <h1>What I’ve studied.</h1>
      <p>
        Coursework and certifications from my résumé, paired with related work
        you can explore.
      </p>
      <div className="history">
        {courses.map(([issuer, title, topic, path, label]) => (
          <article key={title}>
            <strong>{issuer}</strong>
            <div>
              <h2>{title}</h2>
              <p>{topic}</p>
              <Link href={path}>{label} →</Link>
            </div>
          </article>
        ))}
      </div>
      <a className="nextStory" href="/resume.pdf">
        Open original résumé ↗
      </a>
    </main>
  );
}
