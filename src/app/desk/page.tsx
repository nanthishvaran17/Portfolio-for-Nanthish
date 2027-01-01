import Desk from "./Desk";
export const metadata = {alternates:{canonical:"/desk",types:{"application/rss+xml":"/feed.xml"}},
  title: "On my desk · Nanthish S",
  description:
    "Explore my projects, public GitHub activity, milestones and downloadable recruiter kit in English or Tamil.",
};
export default function Page() {
  return <Desk />;
}
