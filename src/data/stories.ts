export const stories = [
  {
    slug: "contest-tracker",
    id: "tracker",
    repo: "Leetcodeurl-s",
    name: "Nandha LeetCode Tracker",
    sector: "Full-stack engineering",
    headline: "When missing data looks like an absence.",
    intro:
      "Faculty need a reliable answer after every contest. A failed lookup tells us nothing about whether a student took part.",
    role: "Team lead & system architecture",
    tools: ["React", "FastAPI", "PostgreSQL", "Docker"],
    steps: [
      [
        "Check the contest",
        "Match the student’s registered accounts to the official contest and its problems. Keep virtual practice separate from the public contest.",
      ],
      [
        "Separate evidence from results",
        "A confirmed participant can solve zero problems. A missing response stays pending while verification is retried. Combining these states would distort the attendance report.",
      ],
      [
        "Give faculty a next step",
        "Department and year filters let mentors focus on their cohort. Attendance and problem counts are separate views, so mentors can distinguish participation from progress.",
      ],
    ],
    lesson:
      "I led a team of three. One of my most important design decisions was to keep verification status separate from the number of problems solved. The project repository reports over 1,500 active students across at least eight departments.",
    prompt:
      "Compare attendance and zero solves in the same week. Which number would you use to plan a mentoring session?",
  },
  {
    slug: "cybertrack-nexus",
    id: "nexus",
    repo: "cybertrack-nexus",
    name: "CyberTrack Nexus",
    sector: "Access control",
    headline: "One review process for four learning platforms.",
    intro:
      "A room, a lab, a machine and a course represent different kinds of progress. I wanted mentors to see the difference before they opened a certificate.",
    role: "Application development",
    tools: ["Java", "WebView", "React", "FastAPI", "PostgreSQL"],
    steps: [
      [
        "Keep the original units",
        "The dashboard separates TryHackMe rooms, Hack The Box machines, PortSwigger labs and Cisco NetAcad courses. Combining the four into a single score would hide what a student actually practised.",
      ],
      [
        "Put the reviewer in context",
        "Start with the department, narrow the list by year and mentor, then open a submission. A missing account and a submission waiting for review each require a different follow-up.",
      ],
      [
        "Define who sees what",
        "On Android, staff review assigned students while students can see their own work and decisions. Private mentor notes stay out of the student view. The web API checks its own permissions.",
      ],
    ],
    lesson:
      "I treated access as part of the workflow. The same submission can appear in two views, but the fields and allowed actions depend on the person looking at it.",
    prompt:
      "Switch from staff to student. Which information needs to disappear, even on the student’s own profile?",
  },
  {
    slug: "mestri-ledger",
    id: "ledger",
    repo: "Mestri-Ledger",
    name: "Mestri Ledger",
    sector: "Mobile & accessibility",
    headline: "A week’s wages, explained in Tamil.",
    intro:
      "On a construction site, attendance, advances and tea expenses can live in different notebooks. By payday, every deduction needs a clear explanation.",
    role: "Mobile application development",
    tools: ["Android", "Flutter", "Dart", "Tamil voice input", "Offline records"],
    steps: [
      [
        "Start with a shift",
        "Record a full or half day against a worker and site. Tamil prompts and voice entry reduce the amount of typing needed on a phone.",
      ],
      [
        "Keep payments traceable",
        "Separate advances and expenses from wages already paid. With six shifts at ₹1,100, earnings are ₹6,600. Subtract a ₹1,000 advance, ₹100 in expenses and ₹3,000 paid to leave ₹2,500.",
      ],
      [
        "Read the balance back",
        "A foreman can hear the balance in Tamil. When payments exceed earnings, the example calculator displays the difference as a credit.",
      ],
    ],
    lesson:
      "The design starts with the question a worker asks on payday. Showing each input makes the answer easier to check than a single total on its own.",
    prompt:
      "Change a shift to half a day, then increase the amount paid. Can you identify the point where the balance becomes a credit?",
  },
];
export const sourceRoot = "https://github.com/nanthishvaran17/";
