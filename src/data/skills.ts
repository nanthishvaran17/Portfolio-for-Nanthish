import { projects } from "./projects";
import { stories } from "./stories";

export function toolsFor(repo: string, tools: string) {
  const story = stories.find((s) => s.repo === repo);
  return Array.from(new Set([...tools.split(" · "), ...(story?.tools || [])]));
}
export const skillIndex = projects.map(([repo, , , , tools]) =>
  toolsFor(repo, tools),
);
export const featuredSkills = [
  "Python",
  "React",
  "FastAPI",
  "Android",
  "PostgreSQL",
  "Docker",
  "Java",
  "Kotlin",
  "TypeScript",
  "OCR",
  "Next.js",
  "IoT",
];
