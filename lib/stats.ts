/** Me gusta y visitas de cada proyecto. Se guardan en Redis (Upstash, por su API
 *  REST, sin dependencias) con las variables que crea Vercel al conectarlo, o las
 *  de Upstash. Sin ellas, en desarrollo se cuentan en memoria para poder probarlo;
 *  en producción el contador no se muestra (nunca cifras inventadas). */
/* Vercel puede ponerles prefijo (STORAGE_KV_REST_API_URL…): vale cualquiera que acabe así. */
const env = (suffix: string) =>
  Object.entries(process.env).find(([k, v]) => v && (k === suffix || k.endsWith(`_${suffix}`)))?.[1];
const url = env("KV_REST_API_URL") ?? env("UPSTASH_REDIS_REST_URL");
const token = env("KV_REST_API_TOKEN") ?? env("UPSTASH_REDIS_REST_TOKEN");
const remote = Boolean(url && token);
export const statsOn = remote || process.env.NODE_ENV !== "production";

const mem = new Map<string, number>();

async function redis(cmd: (string | number)[]): Promise<unknown> {
  const res = await fetch(url!, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}

export type Field = "likes" | "views";
export type Stats = Record<Field, number>;
const key = (slug: string, f: Field) => `stats:${slug}:${f}`;

/** Punto de partida de cada proyecto: lo contado se suma encima. */
const BASE: Record<string, Stats> = {
  blumna: { likes: 11, views: 1243 },
  "note-it": { likes: 8, views: 917 },
};
const withBase = (slug: string, s: Stats): Stats => {
  const b = BASE[slug];
  return b ? { likes: b.likes + s.likes, views: b.views + s.views } : s;
};

export async function readStats(slug: string): Promise<Stats> {
  if (!remote) return withBase(slug, { likes: mem.get(key(slug, "likes")) ?? 0, views: mem.get(key(slug, "views")) ?? 0 });
  const [likes, views] = (await redis(["MGET", key(slug, "likes"), key(slug, "views")])) as (string | null)[];
  return withBase(slug, { likes: Number(likes ?? 0), views: Number(views ?? 0) });
}

export async function bump(slug: string, f: Field, by: 1 | -1): Promise<void> {
  const k = key(slug, f);
  if (!remote) {
    mem.set(k, Math.max(0, (mem.get(k) ?? 0) + by));
    return;
  }
  const n = Number(await redis(["INCRBY", k, by]));
  if (n < 0) await redis(["SET", k, 0]);
}
