import {
  Home,
  Layers,
  FlaskConical,
  Route,
  Mail,
  BookOpen,
  Award,
  Briefcase,
  Box,
  Workflow,
} from "lucide-react";

export const destinations = [
  { label: "Home", href: "/", icon: Home },
  { label: "Work", href: "/projects", icon: Layers },
  { label: "Lab", href: "/labs", icon: FlaskConical },
  { label: "Journey", href: "/journey", icon: Route },
  { label: "Contact", href: "/contact", icon: Mail },
  { label: "Awards", href: "/credentials", icon: Award },
  { label: "Writing", href: "/blog", icon: BookOpen },
  { label: "Recruiters", href: "/profile", icon: Briefcase },
  { label: "Studio", href: "/studio", icon: Box },
  { label: "Engineering replay", href: "/systems", icon: Workflow },
];
export function currentSection(path: string, href: string) {
  if (
    (path === "/security" && href === "/labs") ||
    (path === "/releases" && href === "/projects")
  )
    return "location";
  return path === href
    ? "page"
    : href !== "/" && path.startsWith(href + "/")
      ? "location"
      : undefined;
}
