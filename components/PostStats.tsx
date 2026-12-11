"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { EyeLine, HeartLine } from "./Icons";

type Stats = { likes: number; views: number; liked: boolean };

/* En desarrollo React monta dos veces seguidas: así la visita se cuenta una sola. */
const lastView = new Map<string, number>();
const LIVE_MS = 5000;

/** Me gusta y visitas del proyecto, en la barra del case study junto a la X. Cuenta
 *  la visita al abrir y no aparece hasta tener los números (si el contador no está
 *  conectado, no aparece). */
export function PostStats({ slug, lang, like, views }: { slug: string; lang: Lang; like: string; views: string }) {
  const [s, setS] = useState<Stats | null>(null);
  // Mientras un me gusta va de camino, una lectura antigua no debe deshacerlo en pantalla.
  const busy = useRef(0);
  const api = `/api/stats/${slug}`;

  useEffect(() => {
    let live = true;
    const now = Date.now();
    const again = now - (lastView.get(api) ?? 0) < 2000;
    lastView.set(api, now);
    const load = (init?: RequestInit) =>
      fetch(api, { cache: "no-store", ...init })
        .then((r) => (r.ok ? r.json() : null))
        .then((d: Stats | null) => live && d && !busy.current && setS(d))
        .catch(() => {});
    load(again ? undefined : { method: "POST", body: JSON.stringify({ action: "view" }) });

    // En tiempo real (petición del usuario): mientras la pestaña está a la vista, se
    // vuelven a pedir los números cada pocos segundos, y al volver a ella, al momento.
    let timer = 0;
    const tick = () => {
      window.clearInterval(timer);
      if (document.visibilityState !== "visible") return;
      timer = window.setInterval(() => load(), LIVE_MS);
    };
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
      tick();
    };
    tick();
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      live = false;
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [api]);

  if (!s) return null;
  const fmt = (n: number) => n.toLocaleString(lang === "es" ? "es-ES" : "en-US");

  const toggle = () => {
    const next = !s.liked;
    setS({ ...s, liked: next, likes: Math.max(0, s.likes + (next ? 1 : -1)) });
    busy.current++;
    fetch(api, { method: "POST", cache: "no-store", body: JSON.stringify({ action: next ? "like" : "unlike" }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Stats | null) => d && busy.current === 1 && setS(d))
      .catch(() => {})
      .finally(() => busy.current--);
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
