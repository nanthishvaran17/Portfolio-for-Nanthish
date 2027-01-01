import { ImageResponse } from "next/og";
import { stories } from "@/data/stories";
export const dynamicParams = false;
const entries = [
  ...stories,
  {
    slug: "career-advisory",
    name: "Career & Education Advisor",
    headline: "First prize in AI for Education",
    sector: "Innovation Day 2026",
  },
];
export const generateStaticParams = () => entries.map(({ slug }) => ({ slug }));
export function GET(_: Request, { params }: { params: { slug: string } }) {
  const index = entries.findIndex((s) => s.slug === params.slug);
  if (index < 0) return new Response(null, { status: 404 });
  const item = entries[index];
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(125deg,#eff7ff,#fff3de)",
          color: "#132b50",
          fontSize: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#1158c9",
          }}
        >
          <span>Nanthish S</span>
          <span>Case study / 0{index + 1}</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 78, letterSpacing: "-3px", fontWeight: 700 }}>
            {item.name}
          </div>
          <div style={{ marginTop: 28, fontSize: 38 }}>{item.headline}</div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "3px solid #1158c9",
            paddingTop: 25,
          }}
        >
          <span>{item.sector}</span>
          <span>nanthishvaran.me</span>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
