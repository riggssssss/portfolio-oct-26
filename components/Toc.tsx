"use client";

import { useEffect, useRef, useState } from "react";

/** Índice del case study en la columna del perfil, como un mapa de la página
 *  (petición del usuario): cada sección lleva una barra fina tan alta como larga es
 *  la sección, y la barra se llena de tinta a medida que se lee. La sección que se
 *  está leyendo pasa a tinta; el resto queda en gris claro. */
export function Toc({ items, label }: { items: { id: string; title: string }[]; label: string }) {
  const [active, setActive] = useState<string | null>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const menu = useRef<HTMLDivElement | null>(null);
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  const [dir, setDir] = useState<"up" | "down">("down");
  const [hover, setHover] = useState<string | null>(null);
  // Con ratón, la lista se despliega al pasar por encima (petición del usuario) y se
  // recoge al salir, con un respiro para que no parpadee al cruzar de un nombre a otro.
  const leaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const hoverIn = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
    setOpen(true);
  };
  const hoverOut = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    leaveTimer.current = setTimeout(() => setOpen(false), 180);
  };
  useEffect(() => () => {
    if (leaveTimer.current) clearTimeout(leaveTimer.current);
  }, []);

  // El menú se cierra al pulsar fuera o con Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    addEventListener("pointerdown", onDown);
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("pointerdown", onDown);
      removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const els = items.map((it) => document.getElementById(it.id));
    let frame = 0;
    let last = -1;
    // Cada sección va de su borde superior al de la siguiente; la última, hasta su final.
    const spans = () =>
      els.map((el, i) => {
        if (!el) return { top: 0, height: 1 };
        const top = el.getBoundingClientRect().top + scrollY;
        const next = els[i + 1];
        const end = next ? next.getBoundingClientRect().top + scrollY : top + el.offsetHeight;
        return { top, height: Math.max(1, end - top) };
      });
    let sizes = spans();
    const layout = () => {
      sizes = spans();
      sizes.forEach((s, i) => rows.current[i]?.style.setProperty("flex-grow", String(s.height)));
    };
    const update = () => {
      frame = 0;
      // La línea de lectura, a un 40% de la pantalla; al final de la página, la última
      // sección se da por leída aunque no llegue a esa línea.
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      const line = scrollY + innerHeight * 0.4;
      let idx = -1;
      sizes.forEach((s, i) => {
        const fill = atEnd ? 1 : Math.min(1, Math.max(0, (line - s.top) / s.height));
        rows.current[i]?.style.setProperty("--fill", fill.toFixed(4));
        if (line >= s.top) idx = i;
      });
      // El nombre nuevo entra desde donde va la lectura: de abajo al bajar, de arriba al subir.
      if (idx !== last) {
        if (last !== -1) setDir(idx > last ? "down" : "up");
        last = idx;
      }
      setActive(idx === -1 ? null : items[idx].id);
      setShown(scrollY > 240); // como la web del proyecto: entra al bajar un poco
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      layout();
      onScroll();
    };
    layout();
    update();
    // Las imágenes y los vídeos cambian el largo de las secciones al cargar.
    const ro = new ResizeObserver(onResize);
    ro.observe(document.body);
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      removeEventListener("scroll", onScroll);
    };
  }, [items]);

  // Abajo, a la altura de la web del proyecto (petición del usuario): la sección que
  // se está leyendo; al pulsarla, la lista entera ocupa su sitio y crece hacia arriba
  // (sin repetir el nombre: el de abajo se funde mientras está abierta). Al pasar por una
  // barra, ese nombre se asoma ahí mismo, en gris.
  const current = items.find((it) => it.id === active) ?? items[0];
  const preview = items.find((it) => it.id === hover);
  const label_ = preview ?? current;
  // El nombre que se va sale desenfocándose mientras entra el nuevo (petición del
  // usuario); al pasar por las barras, en cambio, se cambia sin animar.
  const [was, setWas] = useState({ id: label_.id, preview: !!preview });
  const [leaving, setLeaving] = useState<{ id: string; title: string } | null>(null);
  if (was.id !== label_.id || was.preview !== !!preview) {
    const old = items.find((it) => it.id === was.id);
    setLeaving(!preview && !was.preview && old ? old : null);
    setWas({ id: label_.id, preview: !!preview });
  }
  const n = items.length;
  return (
    <>
      <nav className="toc" aria-label={label} onMouseLeave={() => setHover(null)}>
        <ol>
          {items.map((it, i) => (
            <li
              key={it.id}
              ref={(el) => {
                rows.current[i] = el;
              }}
            >
              <a
                href={`#${it.id}`}
                aria-current={active === it.id ? "location" : undefined}
                tabIndex={-1}
                onMouseEnter={() => setHover(it.id)}
              >
                <span className="toc-bar" aria-hidden="true" />
                <span className="sr-only">{it.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      <div
        ref={menu}
        className="toc-now"
        data-shown={shown || undefined}
        data-open={open || undefined}
        onPointerEnter={hoverIn}
        onPointerLeave={hoverOut}
      >
        <ol id="toc-menu" className="toc-menu" aria-label={label} inert={!open}>
          {items.map((it, i) => (
            // Se despliega desde el botón: primero la más cercana, la de arriba la última.
            <li key={it.id} style={{ "--i": n - 1 - i } as React.CSSProperties}>
              <a
                href={`#${it.id}`}
                aria-current={active === it.id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {it.title}
              </a>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="toc-now-btn"
          aria-expanded={open}
          aria-controls="toc-menu"
          tabIndex={shown ? undefined : -1}
          // Con ratón ya se abre al pasar; el clic no la cierra. Con teclado o al tocar, alterna.
          onClick={(e) => setOpen((o) => (e.detail > 0 && matchMedia("(hover: hover)").matches ? true : !o))}
        >
          <span className="toc-now-title" data-preview={preview ? "" : undefined}>
            {leaving && (
              <span
                key={`out-${leaving.id}`}
                className="toc-now-out"
                data-dir={dir}
                aria-hidden="true"
                onAnimationEnd={() => setLeaving(null)}
              >
                {leaving.title}
              </span>
            )}
            <span key={label_.id} data-dir={preview ? undefined : dir}>
              {label_.title}
            </span>
          </span>
        </button>
      </div>
    </>
  );
}
