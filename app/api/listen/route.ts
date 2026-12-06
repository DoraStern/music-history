// Place at app/api/listen/route.ts in your Next.js project.
// npm i @neondatabase/serverless ; env: DATABASE_URL, INGEST_TOKEN
import { neon } from "@neondatabase/serverless";

export async function POST(req: Request) {
  if (req.headers.get("authorization") !== `Bearer ${process.env.INGEST_TOKEN}`) {
    return new Response("unauthorized", { status: 401 });
  }
  const b = await req.json().catch(() => null);
  if (!b?.title || !b?.listenedAt) return new Response("bad request", { status: 400 });

  const sql = neon(process.env.DATABASE_URL!);
  await sql`
    insert into listens (listened_at, title, artist, album, duration_ms, played_ms, source_app)
    values (to_timestamp(${b.listenedAt} / 1000.0), ${b.title}, ${b.artist ?? ""}, ${b.album ?? ""},
            ${b.durationMs ?? 0}, ${b.playedMs ?? 0}, ${b.sourceApp ?? ""})
    on conflict (listened_at, title, source_app) do nothing`;
  return Response.json({ ok: true });
}

export async function GET() {
  return Response.json({ status: "listen endpoint is alive" });
}