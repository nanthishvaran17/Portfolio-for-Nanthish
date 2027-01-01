import type { MetadataRoute } from "next";
import { stories } from "@/data/stories";
import { blogsData } from "@/data/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    "/projects/career-advisory",
    "/profile",
    "/labs",
    "/systems",
    "/credentials",
    "/journey",
    "/desk",
    "/studio",
    "/blog",
    "/security",
    "/releases",
    "/contact",
    ...stories.map(({ slug }) => "/projects/" + slug),
    ...blogsData.map(({ slug }) => "/blog/" + slug),
  ];
  return paths.map((path) => ({ url: "https://www.nanthishvaran.me" + path }));
}
