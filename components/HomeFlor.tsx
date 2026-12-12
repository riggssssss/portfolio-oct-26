"use client";

import { useEffect, useRef } from "react";
import { Flor } from "./Flor";

/** El dibujo de la portada: cada trozo lleva el fondo del proyecto que tiene al lado, y entre
 *  uno y otro se difumina. Al bajar, el paso de un fondo al siguiente sube con los proyectos. */
export function HomeFlor({ bgs }: { bgs: string[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const flor = el?.querySelector<HTMLElement>(".cs-flor");
    if (!el || !flor) return;
    const posts = [...document.querySelectorAll(".feed > .post")];
    const layers = [...el.querySelectorAll<HTMLElement>(".cs-flor-bg")];
    let frame = 0;
    const place = () => {
      frame = 0;
      const top = flor.getBoundingClientRect().top;
      // Cada fondo empieza a media altura entre su proyecto y el de encima.
      layers.forEach((l, i) => {
        const [a, b] = [posts[i], posts[i + 1]];
        if (!a || !b) return;
        const y = (a.getBoundingClientRect().bottom + b.getBoundingClientRect().top) / 2 - top;
        l.style.setProperty("--from", `${Math.round(y)}px`);
      });
    };
    const ask = () => {
      frame ||= requestAnimationFrame(place);
    };
    place();
    addEventListener("scroll", ask, { passive: true });
    const size = new ResizeObserver(ask);
    size.observe(document.body);
    size.observe(flor);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      size.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="home-flor">
      <Flor bg={bgs[0]} over={bgs.slice(1)} />
    </div>
  );
}
