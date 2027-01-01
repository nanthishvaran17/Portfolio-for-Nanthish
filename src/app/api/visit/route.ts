const allowed = new Set([
  "home",
  "projects",
  "profile",
  "security",
  "writing",
  "releases",
]);
export async function POST(request: Request) {
  const h = request.headers;
  if (
    h.get("sec-fetch-site") !== "same-origin" ||
    h.get("dnt") === "1" ||
    h.get("sec-gpc") === "1" ||
    Number(h.get("content-length") || Infinity) > 20
  )
    return new Response(null, { status: 403 });
  const section = await request.text();
  if (!allowed.has(section)) return new Response(null, { status: 400 });
  console.info(JSON.stringify({ event: "portfolio-view", section }));
  return new Response(null, { status: 204 });
}
