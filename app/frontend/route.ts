import { NextResponse, type NextRequest } from "next/server";
import { VIEW_COOKIE } from "@/lib/view";

/** adriangarcia.space/frontend: guarda el modo frontend y lleva al inicio, así la
 *  dirección que se ve después es la de siempre. */
export function GET(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/", req.url));
  res.cookies.set(VIEW_COOKIE, "frontend", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}
