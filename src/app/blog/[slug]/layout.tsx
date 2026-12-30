import { blogsData } from "@/data/portfolioData";
export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogsData.find((item) => item.slug === params.slug);
  return post
    ? { title: post.title + " | Nanthish S", description: post.summary }
    : { title: "Article unavailable | Nanthish S" };
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
