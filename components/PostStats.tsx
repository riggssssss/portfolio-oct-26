"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { EyeLine, HeartLine } from "./Icons";

type Stats = { likes: number; views: number; liked: boolean };

/* En desarrollo React monta dos veces seguidas: así la visita se cuenta una sola. */
const lastView = new Map<string, number>();

/** Me gusta y visitas del proyecto, en la barra del case study junto a la X. Cuenta
 *  la visita al abrir y no aparece hasta tener los números (si el contador no está
 *  conectado, no aparece). */
export function PostStats({ slug, lang, like, views }: { slug: string; lang: Lang; like: string; views: string }) {
  const [s, setS] = useState<Stats | null>(null);
  const api = `/api/stats/${slug}`;

  useEffect(() => {
    let live = true;
    const now = Date.now();
    const again = now - (lastView.get(api) ?? 0) < 2000;
    lastView.set(api, now);
    fetch(api, again ? undefined : { method: "POST", body: JSON.stringify({ action: "view" }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Stats | null) => live && d && setS(d))
      .catch(() => {});
    return () => {
      live = false;
    };
  }, [api]);

  if (!s) return null;
  const fmt = (n: number) => n.toLocaleString(lang === "es" ? "es-ES" : "en-US");

  const toggle = () => {
    const next = !s.liked;
    setS({ ...s, liked: next, likes: Math.max(0, s.likes + (next ? 1 : -1)) });
    fetch(api, { method: "POST", body: JSON.stringify({ action: next ? "like" : "unlike" }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Stats | null) => d && setS(d))
      .catch(() => {});
  };

  return (
    <div className="stats">
      <button type="button" className="stats-like" aria-pressed={s.liked} aria-label={`${like}, ${fmt(s.likes)}`} onClick={toggle}>
        <HeartLine size={16} strokeWidth={1.5} filled={s.liked} />
        <span aria-hidden="true">{fmt(s.likes)}</span>
      </button>
      <span className="stats-views">
        <EyeLine size={16} strokeWidth={1.5} />
        {fmt(s.views)}
        <span className="sr-only"> {views}</span>
      </span>
    </div>
  );
}
