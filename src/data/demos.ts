import { stories } from "./stories";
export const demos = [
  {
    ...stories[0],
    label: "Tracker",
    prompt: "A contest result is late. How do you record attendance?",
    app: 2,
  },
  {
    id: "career",
    slug: "career-advisory",
    repo: "Career-And-Guidence-Apps",
    name: "Career & Education Advisor",
    label: "Careers",
    prompt: "Pick an interest and try a first step toward a career.",
    app: 3,
  },
  {
    ...stories[2],
    label: "Ledger",
    prompt: "Change the number of shifts and check the balance in Tamil.",
    app: 1,
  },
  {
    ...stories[1],
    label: "Nexus",
    prompt: "Switch roles to see what a mentor can keep private.",
    app: 0,
  },
];
export const askAbout = (title: string) =>
  "/contact?project=" + encodeURIComponent(title) + "#message";
