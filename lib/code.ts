import type { Lang } from "./i18n";

/* Los fragmentos de código de la vista de frontend (petición del usuario). Son reales, recortados y
   con los comentarios en los dos idiomas: los de Blumna, de la tienda; los de Note it, de la app. */
export type CodeSet = "blumna-front" | "blumna-back" | "note-it";
export type CodeFile = { file: string; note: string; code: string };

export function codeFiles(set: CodeSet, lang: Lang): CodeFile[] {
  const c = (en: string, es: string) => (lang === "es" ? es : en);
  if (set === "blumna-front")
    return [
      {
        file: "shop/spring.ts",
        note: c(
          "The cover of the shop opens with the movement of a spring. I calculate its curve once and hand it to the browser, which plays it without any animation library.",
          "La portada de la tienda se abre con el movimiento de un muelle. Calculo su curva una sola vez y se la entrego al navegador, que la reproduce sin ninguna librería de animación.",
        ),
        code: `${c("// Like in SwiftUI, how long it feels and how much it bounces.", "// Como en SwiftUI, lo que se siente que dura y cuánto rebota.")}
export function spring(duration: number, bounce = 0) {
  const w = (2 * Math.PI) / duration, z = 1 - bounce
  const wd = w * Math.sqrt(Math.max(0, 1 - z * z))
  const x = (t: number) => z >= 1
    ? 1 - (1 + w * t) * Math.exp(-w * t)
    : 1 - Math.exp(-z * w * t) *
        (Math.cos(wd * t) + ((z * w) / wd) * Math.sin(wd * t))

  ${c("// It stops when it is within 2 thousandths of the end.", "// Se para cuando está a menos de 2 milésimas del final.")}
  let end = 0
  for (let t = 0; t < 6; t += 1 / 240)
    if (Math.abs(1 - x(t)) > 0.002) end = t
  end += 1 / 240

  const n = Math.max(24, Math.round(end * 60))
  const pts = Array.from({ length: n + 1 }, (_, i) =>
    i === n ? 1 : +x((end * i) / n).toFixed(4))
  const easing = \`linear(\${pts.join(', ')})\`
  return { easing, duration: Math.round(end * 1000) }
}`,
      },
      {
        file: "shop/smooth.ts",
        note: c(
          "To save battery, Safari can drop to 30 frames per second and the smooth scroll stutters. The shop notices, returns to the native scroll and brings the smooth one back when the frames recover.",
          "Para ahorrar batería, Safari puede bajar a 30 fotogramas por segundo y el scroll suave va a saltos. La tienda lo detecta, vuelve al scroll nativo y recupera el suave cuando vuelven los fotogramas.",
        ),
        code: `${c("// The average time between frames decides who moves the page.", "// La media de tiempo entre fotogramas decide quién mueve la página.")}
let last = 0, dt = 1000 / 60

const raf = (t: number) => {
  const d = t - last
  last = t
  ${c("// A long gap is a tab in the background, so it does not count.", "// Un hueco largo es una pestaña de fondo, así que no cuenta.")}
  if (d > 0 && d < 100) {
    dt += (d - dt) * 0.1
    const smooth = lenis!.options.smoothWheel
    if (smooth && dt > 26) lenis!.options.smoothWheel = false
    else if (!smooth && dt < 20) lenis!.options.smoothWheel = true
  }
  lenis!.raf(t)
  requestAnimationFrame(raf)
}
requestAnimationFrame(raf)`,
      },
      {
        file: "shop/drawer.ts",
        note: c(
          "The open panel is kept in the address of the page. When the customer reloads or goes back, the cart and the account appear just as they were left.",
          "El panel abierto se guarda en la dirección de la página. Cuando el cliente recarga o vuelve atrás, el carrito y la cuenta aparecen tal y como los dejó.",
        ),
        code: `let open = first.cart
const subs = new Set<() => void>()

${c("// The address remembers the panel, without adding a step to the history.", "// La dirección recuerda el panel, sin añadir un paso al historial.")}
function remember() {
  const u = new URL(location.href)
  const v = open ? 'cart' : account.open ? tab ?? 'account' : null
  if (v) u.searchParams.set('panel', v)
  else u.searchParams.delete('panel')
  if (u.href !== location.href) history.replaceState(history.state, '', u)
}

const set = (v: boolean) => {
  if (open !== v) { open = v; remember(); subs.forEach((f) => f()) }
}

export const useCartOpen = () => useSyncExternalStore(
  (f) => (subs.add(f), () => subs.delete(f)),
  () => open,
  () => false,
)`,
      },
    ];
  if (set === "blumna-back")
    return [
      {
        file: "server/stripe.ts",
        note: c(
          "Stripe reports each payment with a signed message. The server checks the signature and its age before marking the order as paid, so nobody can forge a payment.",
          "Stripe avisa de cada pago con un mensaje firmado. El servidor comprueba la firma y su antigüedad antes de dar el pedido por pagado, para que nadie pueda inventarse un pago.",
        ),
        code: `export function webhookEvent(raw: Buffer, header: string | undefined) {
  if (!HOOK || !header) return null
  const parts = header.split(',')
    .map((p) => p.split('=') as [string, string])
  const t = Number(parts.find(([k]) => k === 't')?.[1])

  ${c("// After 5 minutes it could be an old message sent again.", "// Pasados 5 minutos podría ser un aviso viejo repetido.")}
  const age = Math.abs(Date.now() / 1000 - t)
  if (!Number.isFinite(t) || age > 300) return null

  const want = createHmac('sha256', HOOK)
    .update(\`\${t}.\`).update(raw).digest()
  const ok = parts.some(([k, v]) => {
    if (k !== 'v1' || !/^[0-9a-f]{64}$/.test(v ?? '')) return false
    return timingSafeEqual(Buffer.from(v, 'hex'), want)
  })
  if (!ok) return null
  try { return JSON.parse(raw.toString('utf8')) } catch { return null }
}`,
      },
    ];
  return [
    {
      file: "lib/people.ts",
      note: c(
        "When an entry mentions a birthday, the app looks for its date in earlier entries. It then brings the task forward by the time it needs, such as a week to book a table.",
        "Cuando una entrada menciona un cumpleaños, la app busca su fecha en entradas anteriores. Después adelanta la tarea el tiempo necesario, como una semana para reservar mesa.",
      ),
      code: `${c("// How many days ahead each thing is done.", "// Con cuántos días de antelación se hace cada cosa.")}
const AHEAD: [RegExp, number][] = [
  [/\\b(organizar|preparar|fiesta|sorpresa|plan|party|surprise)\\b/, 14],
  [/\\b(reservar|reserva|book|booking|reserve)\\b/, 7],
  [/\\b(regalo|comprar|encargar|gift|present|buy|order)\\b/, 5],
];
export const aheadOf = (text: string) =>
  AHEAD.find(([re]) => re.test(norm(text)))?.[1] ?? 0;

export function birthdayPlan(text: string, s: State, today: string) {
  const said = peopleIn(text, s.items)[0];
  if (!said) return null;
  const who = known(said, s.settings?.people);
  const day = birthdayOf(who, s.items, s.settings?.people);
  if (!day) return { who, said, day: null, due: null, ahead: 0 };

  const on = nextDay(day, today);
  const ahead = aheadOf(text);
  const before = ahead ? plus(on, -ahead) : on;
  ${c("// Too late to be early, so it is for today.", "// Si ya no da tiempo a adelantarse, es para hoy.")}
  return { who, said, day, due: before < today ? today : before, ahead };
}`,
    },
    {
      file: "lib/study.ts",
      note: c(
        "Saying which days are not available to study is not a task. The app recognises it, finds the exams it affects and keeps those days free of study.",
        "Decir qué días no se puede estudiar no es una tarea. La app lo reconoce, busca los exámenes a los que afecta y deja esos días libres de estudio.",
      ),
      code: `const STUDY = /\\b(estudi\\w*|examen\\w*|repas\\w*|study\\w*|exam\\w*|revis\\w*)\\b/;

export function studyRule(raw: string, s: State, now = new Date()) {
  const n = norm(raw).replace(/['’]/g, '');
  const rule = restOf(n);
  if (!rule) return null;

  ${c("// The exams still to come.", "// Los exámenes que quedan por delante.")}
  const today = iso(now);
  const exams = pending(s).filter(
    (i) => !!i.minutes && !!i.due && !i.prep && i.due > today);
  if (!exams.length) return null;

  ${c("// The ones it names, or all of them if it only says «study».", "// Los que nombra, o todos si solo dice «estudiar».")}
  const words = new Set(n.split(/[^a-z0-9ñ]+/));
  const named = exams.filter((i) =>
    (i.subject && n.includes(norm(i.subject))) ||
    keywords(i.text).some((k) => !GENERIC.test(k) && words.has(k)));
  if (!named.length && !STUDY.test(n)) return null;
  return { ids: (named.length ? named : exams).map((i) => i.id), ...rule };
}`,
    },
  ];
}
