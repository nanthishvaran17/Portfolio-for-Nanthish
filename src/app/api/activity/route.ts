import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
const account = "https://api.github.com/users/nanthishvaran17/";
async function read(path: string) {
  const response = await fetch(account + path, {
    signal: AbortSignal.timeout(5500),
    headers: { Accept: "application/vnd.github+json" },
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Unavailable");
  return response.json();
}
type Repo = {
  name: string;
  language: string | null;
  fork: boolean;
  pushed_at: string;
};
export async function GET() {
  try {
    const [repos, events]: [Repo[], { type: string; created_at: string }[]] =
      await Promise.all([
        read("repos?sort=pushed&per_page=100"),
        read("events/public?per_page=100").catch(() => null),
      ]);
    const own = repos.filter((r) => !r.fork && r.pushed_at);
    const languages = Array.from(
      new Set(own.map((r) => r.language).filter(Boolean)),
    ).slice(0, 8);
    const days = Array.from({ length: 28 }, (_, i) =>
      new Date(Date.now() - (27 - i) * 86400000).toISOString().slice(0, 10),
    );
    return NextResponse.json(
      {
        updated: new Date().toISOString(),
        languages,
        repos: own
          .slice(0, 5)
          .map((r) => ({ name: r.name, date: r.pushed_at.slice(0, 10) })),
        days: events
          ? days.map((date) => ({
              date,
              count: events.filter(
                (e) => e.type === "PushEvent" && e.created_at.startsWith(date),
              ).length,
            }))
          : [],
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800",
        },
      },
    );
  } catch {
    return NextResponse.json({ error: "GitHub unavailable" }, { status: 503 });
  }
}
