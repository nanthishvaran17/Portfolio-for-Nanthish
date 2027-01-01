import Link from "next/link";
export const metadata = {alternates:{canonical:"/journey",types:{"application/rss+xml":"/feed.xml"}}, title: "My journey | Nanthish S" };
const entries = [
  [
    "Dharmapuri",
    "The language I grew up with",
    "When I think about software for people back home, I start with the words we use every day. A worker should be able to ask how much pay is left and hear the answer in Tamil.",
    "/#postcards",
    "Read my postcards",
  ],

  [
    "2024 – 2028",
    "Studying Cyber Security",
    "I’m from Dharmapuri, Tamil Nadu. At Nandha Engineering College in Erode, I study Computer Science and Engineering with a specialisation in Cyber Security. My coursework includes networks, databases and programming.",
    "/credentials#learning",
    "View coursework",
  ],
  [
    "Campus · IoT workshop",
    "Code I could watch move",
    "At a two-day workshop, I built and presented an autonomous robotic car. The result of my code was running across the floor. I also presented a monitoring and automation prototype called PUMS.",
    "/credentials#robotics",
    "See the workshop",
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
    "2026 · IEEE",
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
  [
    "Building for home",
    "A balance you can hear",
    "In Mestri Ledger, I brought shifts, advances and payments into one calculation. I wanted the person receiving the money to be able to check it in Tamil, too.",
    "/projects#try-ledger",
    "Change a shift",
  ],
  [
    "Writing",
    "Notes from my coursework",
    "Writing gives me a way to revisit what I’ve learned about web security and developer tools. I’ve published two notes here.",
    "/blog",
    "Read my articles",
  ],
  [
    "Looking ahead · 2028",
    "The next team I want to join",
    "I’m working towards my degree and looking for an internship where I can learn from engineers who build and maintain software that people rely on.",
    "/profile",
    "View my recruiter brief",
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
      <div className="collectionShortcuts">
        <a href="/#ride">Ride the illustrated train ↗</a>
        <a href="/projects#collection">Explore my work ↗</a>
      </div>
      <div className="history lifeLine">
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
