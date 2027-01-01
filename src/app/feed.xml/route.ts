import { blogsData } from "@/data/portfolioData";
export const dynamic = "force-static";
const escapeText = (s: string) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
export function GET() {
  const base = "https://www.nanthishvaran.me/blog";
  const items = [...blogsData]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .map((p) => {
      const url = base + "/" + p.slug;
      return `<item><title>${escapeText(p.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.date + " 00:00 GMT").toUTCString()}</pubDate><description>${escapeText(p.summary)}</description></item>`;
    });
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Nanthish S</title><link>${base}</link><description>Engineering notes and project stories</description>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  );
}
