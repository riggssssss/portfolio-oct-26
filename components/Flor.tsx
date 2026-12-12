"use client";

import { useEffect, useRef } from "react";

/* Las piezas del dibujo, del SVG del usuario, en sus coordenadas. */
const VIEW = { x: 1960, y: 1490, w: 1960, h: 2360 }; // la silueta y el aire que necesita para mecerse
const REST_LEG = "M3315.78,2237.92C3091.99,2236.12 2554.82,2777.43 2754,3740.14";
const FREE_LEG = "M4076.08,3284.48C3905.66,3314.21 3817.63,3313.8 3709.37,3236.53C3557.02,3127.79 3408.97,2729.57 3524.27,2425.59";
const SOLE = "M3742.77,3244.37L3806.57,3548.06";
const HEAD =
  "M3298.48,2403.17C3210.14,2353.48 2890.47,2104.9 3100.64,1671.43C3200.87,1464.71 3574.07,1191.82 3545.11,1655.17C3747.62,1314.1 4238.05,1510.29 3896.17,1946.84C4284.24,1691.29 4530.34,1920.65 4298.53,2229.72C3995.72,2633.47 3506.95,2562.45 3298.48,2403.17Z";
const EYES = [
  { d: "M2486.97,2089.25C2480.36,2114.86 2478.83,2165.91 2480.51,2191.51", x: 2483, y: 2140.4 },
  { d: "M2783.55,2140.38C2770.82,2165.99 2767.87,2217.04 2771.1,2242.64", x: 2776, y: 2191.5 },
];
const HIP = { x: 2840, y: 2702 }; // donde la cabeza se apoya en la pierna quieta
const FREE_HIP = { x: 3033, y: 2576 }; // de donde cuelga la otra

const SWAY = 3.8; // s, ida y vuelta
const BLINK = 4.6; // s entre parpadeos
const RAD = Math.PI / 180;

/** El dibujo del pie, en bucle: se mece sobre una pierna, balancea la otra y parpadea. Las rayas
 *  no se mueven: son el fondo (CSS), y encima un lienzo blanco con la silueta recortada, que es
 *  lo único animado. `bg` es el fondo del siguiente proyecto; `over`, más fondos encima, en la
 *  portada (HomeFlor.tsx). */
export function Flor({ bg, over }: { bg: string; over?: string[] }) {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = box.current;
    const cv = canvas.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !ctx) return;
    const [rest, free, sole, head] = [REST_LEG, FREE_LEG, SOLE, HEAD].map((d) => new Path2D(d));
    const eyes = EYES.map((e) => ({ ...e, path: new Path2D(e.d) }));
    const paper = getComputedStyle(cv).color;
    const still = matchMedia("(prefers-reduced-motion: reduce)");

    const turn = (at: { x: number; y: number }, deg: number) => {
      ctx.translate(at.x, at.y);
      ctx.rotate(deg * RAD);
      ctx.translate(-at.x, -at.y);
    };
    const stroke = (p: Path2D, width: number, ...m: [number, number, number, number, number, number]) => {
      ctx.save();
      ctx.transform(...m);
      ctx.lineWidth = width;
      ctx.stroke(p);
      ctx.restore();
    };

    const draw = (t: number) => {
      const s = Math.sin((t / SWAY) * 2 * Math.PI);
      const kick = Math.sin((t / SWAY) * 2 * Math.PI - 1.2);
      const b = Math.max(0, 1 - Math.abs((t % BLINK) - (BLINK - 0.2)) / 0.13); // 0 abierto, 1 cerrado

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = paper;
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.setTransform(cv.width / VIEW.w, 0, 0, cv.height / VIEW.h, 0, 0);
      ctx.translate(-VIEW.x, -VIEW.y);

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineJoin = "round";
      ctx.lineCap = "butt";
      stroke(rest, 304.02, 1, 0, 0, 1, -475.589, 463.936);
      ctx.save();
      ctx.translate(0, -14 * (1 + s));
      turn(HIP, 3 * s);
      ctx.save();
      turn(FREE_HIP, -2 - 7 * kick);
      stroke(free, 304.02, 1, 0, 0, 1, -491.572, 150.21);
      stroke(sole, 121.12, 0.999794, 0.0203167, -0.0203167, 0.999794, -2.41785, -58.9879);
      ctx.restore();
      stroke(head, 207.12, 1, 0, 0, 1, -717.819, 300.258);
      ctx.save();
      ctx.translate(-717.819, 300.258);
      ctx.fill(head);
      ctx.restore();

      ctx.globalCompositeOperation = "source-over";
      ctx.strokeStyle = paper;
      ctx.lineWidth = 121.12;
      ctx.lineCap = "round";
      for (const e of eyes) {
        ctx.save();
        ctx.translate(e.x, e.y);
        ctx.scale(1, 1 - 0.88 * b);
        ctx.translate(-e.x, -e.y);
        ctx.stroke(e.path);
        ctx.restore();
      }
      ctx.restore();
    };

    let frame = 0;
    let near = false;
    const loop = (ms: number) => {
      draw(ms / 1000);
      frame = requestAnimationFrame(loop);
    };
    const run = () => {
      cancelAnimationFrame(frame);
      if (still.matches) draw(0);
      else if (near) frame = requestAnimationFrame(loop);
    };

    const size = new ResizeObserver(() => {
      const r = devicePixelRatio || 1;
      cv.width = Math.round(cv.clientWidth * r);
      cv.height = Math.round(cv.clientHeight * r);
      draw(still.matches ? 0 : performance.now() / 1000);
      el.dataset.on = "";
    });
    size.observe(cv);
    // Solo se anima mientras está en pantalla.
    const seen = new IntersectionObserver(([e]) => {
      near = e.isIntersecting;
      run();
    });
    seen.observe(el);
    still.addEventListener("change", run);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      seen.disconnect();
      still.removeEventListener("change", run);
    };
  }, []);

  return (
    <div ref={box} className="cs-flor" style={{ "--flor-bg": bg } as React.CSSProperties} aria-hidden="true">
      {over?.map((o) => (
        <div key={o} className="cs-flor-bg" style={{ "--flor-bg": o } as React.CSSProperties} />
      ))}
      <canvas ref={canvas} />
    </div>
  );
}
