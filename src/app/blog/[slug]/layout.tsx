import { blogsData } from "@/data/portfolioData";
export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = blogsData.find((item) => item.slug === params.slug);
  return post
    ? { alternates:{canonical:"/blog/"+post.slug},openGraph:{type:"article",title:post.title,description:post.summary,images:["/portfolio-preview.jpg"],publishedTime:new Date(post.date+" 00:00 GMT").toISOString()}, title: post.title + " | Nanthish S", description: post.summary }
    : { title: "Article unavailable | Nanthish S" };
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
