import Link from "next/link";
export const metadata = { title: "My journey | Nanthish S" };
const entries = [
  [
    "2024 – 2028",
    "Studying Cyber Security",
    "I’m from Dharmapuri, Tamil Nadu. At Nandha Engineering College in Erode, I study Computer Science and Engineering with a specialisation in Cyber Security. My coursework includes networks, databases and programming.",
    "/credentials",
    "View coursework",
  ],
  [
    "Innovation Day 2026",
    "Building a career advisor",
    "My team connected interest-based career recommendations with aptitude tests and scholarships. Our project won first prize in AI for Education.",
    "/projects/career-advisory",
    "Read the project story",
  ],
  [
    "June – July 2026",
    "Training at NUX Software Solutions",
    "During my internship in Coimbatore, I worked with Linux tools and explored how network security concepts apply in a lab setting.",
    "/profile",
    "See my internship profile",
  ],
  [
    "2026 – 2028 · IEEE",
    "Chairing the IEEE SMC student chapter",
    "As Chair of the IEEE Systems, Man, and Cybernetics Society student chapter, I worked with faculty and student volunteers to organise six events. The work involved coordinating people, communicating plans and making technical workshops approachable.",
    "/credentials#smc",
    "View chapter role",
  ],
  [
    "2026 · Engineering",
    "Leading a three-person team",
    "I designed the architecture for Nandha LeetCode Tracker. A central question was how to tell the difference between a missed contest and a failed data request.",
    "/projects/contest-tracker",
    "See the verification flow",
  ],
];
export default function Journey() {
  return (
    <main className="folio wrap">
      <span className="kicker">About Nanthish</span>
      <h1>My path into engineering</h1>
      <p>
        I study cybersecurity, chair our IEEE SMC student chapter and lead the
        team behind Nandha LeetCode Tracker.
      </p>
      <div className="history">
        {entries.map(([year, title, text, url, label]) => (
          <article key={title}>
            <strong>{year}</strong>
            <div>
              <h2>{title}</h2>
              <p>{text}</p>
              <Link href={url}>{label} →</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
