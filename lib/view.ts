import { cookies } from "next/headers";
import { ui, uiFrontend, type Lang, type UI } from "./i18n";
import type { Post, Section } from "./posts";

/** Modo frontend (petición del usuario): quien entra por /frontend recibe esta cookie
 *  y ve la bio y el orden de los case studies pensados para frontend. Sin ella, el
 *  portfolio mixto de siempre. No se esconde nada, solo cambia el orden. */
export const VIEW_COOKIE = "view";
export type View = "frontend" | "mixed";

export async function getView(): Promise<View> {
  return (await cookies()).get(VIEW_COOKIE)?.value === "frontend" ? "frontend" : "mixed";
}

/** Los textos de la interfaz, con la bio del modo frontend si toca. */
export async function getUi(lang: Lang): Promise<UI> {
  return (await getView()) === "frontend" ? { ...ui[lang], ...uiFrontend[lang] } : ui[lang];
}

/** El rol de cada proyecto, el de frontend si toca. Antes de traducir. */
export function roleFor(post: Post, view: View): Post {
  return view === "frontend" && post.meta.roleFrontend ? { ...post, meta: { ...post.meta, role: post.meta.roleFrontend } } : post;
}

/** El código (`code`), solo en modo frontend. Ahí, lo técnico (`stack`) justo después de la cabecera y la identidad
 *  visual (`brand`) al final, antes de la reflexión; el resto, en su orden. */
export function orderSections(sections: Section[], view: View): Section[] {
  if (view !== "frontend") return sections.map((s) => ({ ...s, code: undefined, stack: s.stack?.map((g) => ({ ...g, code: undefined })) }));
  const rank = (s: Section) => (s.stack ? 0 : s.id === "reflection" ? 3 : s.brand ? 2 : 1);
  return [...sections].sort((a, b) => rank(a) - rank(b));
}
