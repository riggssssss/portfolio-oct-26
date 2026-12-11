import { NextResponse, type NextRequest } from "next/server";
import { VIEW_COOKIE } from "@/lib/view";

/** adriangarcia.space/product: borra el modo frontend (si lo había) y lleva al inicio con
 *  el portfolio de siempre, diseñador de producto primero. */
export function GET(req: NextRequest) {
  const res = NextResponse.redirect(new URL("/", req.url));
  res.cookies.delete(VIEW_COOKIE);
  return res;
}
