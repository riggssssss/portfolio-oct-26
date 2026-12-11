import type { NextRequest } from "next/server";
import { cookies } from "next/headers";
import { getPost } from "@/lib/posts";
import { bump, readStats, statsOn } from "@/lib/stats";

/** GET: los números. POST { action: "view" | "like" | "unlike" }: suma o resta.
 *  Una cookie por proyecto evita contar dos veces la misma visita (en un día) o el
 *  mismo me gusta. */
const DAY = 60 * 60 * 24;

async function check(slug: string) {
  return statsOn && getPost(slug) ? null : new Response(null, { status: 404 });
}

export async function GET(_req: NextRequest, ctx: RouteContext<"/api/stats/[slug]">) {
  const { slug } = await ctx.params;
  const no = await check(slug);
  if (no) return no;
  const jar = await cookies();
  return Response.json({ ...(await readStats(slug)), liked: jar.has(`liked-${slug}`) });
}

export async function POST(req: NextRequest, ctx: RouteContext<"/api/stats/[slug]">) {
  const { slug } = await ctx.params;
  const no = await check(slug);
  if (no) return no;
  const { action } = (await req.json().catch(() => ({}))) as { action?: string };
  const jar = await cookies();
  const opts = { path: "/", sameSite: "lax" as const, httpOnly: true, secure: process.env.NODE_ENV === "production" };
  const liked = jar.has(`liked-${slug}`);

  if (action === "view" && !jar.has(`seen-${slug}`)) {
    await bump(slug, "views", 1);
    jar.set(`seen-${slug}`, "1", { ...opts, maxAge: DAY });
  } else if (action === "like" && !liked) {
    await bump(slug, "likes", 1);
    jar.set(`liked-${slug}`, "1", { ...opts, maxAge: 365 * DAY });
  } else if (action === "unlike" && liked) {
    await bump(slug, "likes", -1);
    jar.delete(`liked-${slug}`);
  } else if (!["view", "like", "unlike"].includes(action ?? "")) {
    return new Response(null, { status: 400 });
  }
  return Response.json({ ...(await readStats(slug)), liked: action === "like" || (liked && action !== "unlike") });
}
