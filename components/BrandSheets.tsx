import type { ReactNode } from "react";
import type { Lang } from "@/lib/i18n";

/** Identidad de Blumna en código, no en imagen (petición del usuario): dos láminas
 *  (cada una en su contenedor, al modo de la guía de Danelec que pasó el usuario)
 *  con las tipografías reales, cada una con su nombre escrito en ella misma de la tienda (Apfel Grotezk, Geist Mono), el logo en
 *  SVG y la paleta en bloques. Todo se mide en unidades del contenedor, así que la
 *  lámina escala entera como lo haría una imagen. */
const COPY = {
  en: {
    fonts: "Fonts",
    primary: ["Primary", "Regular 400 · Mittel 500"],
    label: ["Label", "Product label only"],
    symbol: "Symbol",
    lockup: "Lockup",
    palette: "Colour palette",
    roles: ["Core", "Text", "Soft", "Muted", "Label", "Ground"],
  },
  es: {
    fonts: "Tipografías",
    primary: ["Principal", "Regular 400 · Mittel 500"],
    label: ["Etiqueta", "Solo en la etiqueta del producto"],
    symbol: "Símbolo",
    lockup: "Imagotipo",
    palette: "Paleta de color",
    roles: ["Base", "Texto", "Suave", "Tenue", "Etiqueta", "Fondo"],
  },
} as const;

const SWATCHES = ["#171615", "#4F4B47", "#76716B", "#96918A", "#F0EFEB", "#FFFFFF"];
/** Sobre los tres primeros, el texto en blanco. */
const DARK = 3;

const ARC = "M751,1114C751,1114 686.734,1457.38 1003,1459C1298.48,1460.52 1245,1119.1 1245,1119.1";

/** Trazo de 80 (era 50), un poco por debajo del palo de la «l» de Apfel (96)
 *  (petición del usuario). El viewBox crece con el trazo para que nada se corte. */
function Mark() {
  return (
    <svg className="bs-mark" viewBox="0 0 1160 800.5" aria-hidden="true">
      <g
        transform="translate(-601.4,-781.6)"
        fill="none"
        stroke="currentColor"
        strokeWidth={80}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path transform="matrix(1,0,0,1,162.373,67.1024)" d={ARC} />
        <path transform="matrix(-1,0,0,-1,1905.21,2295.1)" d={ARC} />
        <path
          transform="matrix(1,0,0,1,164.373,80.1024)"
          d="M989.84,1101C989.84,1101 1017.3,792.582 1310.1,790C1561.38,787.784 1541,1134 1541,1134"
        />
      </g>
    </svg>
  );
}

/** La zona de respeto: 1x rayado alrededor de la pieza, con las esquinas en blanco. */
function Zone({ kind, label, children }: { kind: string; label?: string; children: ReactNode }) {
  return (
    <div className={`bs-zone bs-z-${kind}`} role={label ? "img" : undefined} aria-label={label}>
      {[0, 1, 2, 3].map((i) => (
        <i key={i} className="bs-c" aria-hidden="true" />
      ))}
      <div className="bs-zone-in" aria-hidden={label ? "true" : undefined}>
        {children}
      </div>
    </div>
  );
}

const Word = () => <span className="bs-word">blumna</span>;

function Spec({ lines }: { lines: readonly string[] }) {
  return (
    <p className="bs-spec">
      {lines.map((l, i) => (
        <span key={i} className={i ? undefined : "bs-k"}>
          {l}
        </span>
      ))}
    </p>
  );
}

export function BrandSheets({ lang }: { lang: Lang }) {
  const c = COPY[lang];
  return (
    <div className="bs-stack">
      <div className="bs-grid">
        <div className="bs bs-lock-box">
          <span className="bs-h">{c.lockup}</span>
          <Zone kind="lock" label="blumna">
            <Mark />
            <Word />
          </Zone>
        </div>
        <div className="bs bs-sym-box">
          <span className="bs-h">{c.symbol}</span>
          <Zone kind="sym" label={c.symbol}>
            <Mark />
          </Zone>
        </div>
        <div className="bs bs-fonts-box">
          <span className="bs-h">{c.fonts}</span>
          <div className="bs-fonts">
            <div>
              <span className="bs-name bs-apfel">Apfel Grotezk</span>
              <Spec lines={c.primary} />
            </div>
            <div>
              <span className="bs-name bs-mono">Geist Mono</span>
              <Spec lines={c.label} />
            </div>
          </div>
        </div>
      </div>

      <div className="bs">
        <span className="bs-head">
          <span className="bs-h">{c.palette}</span>
          <span className="bs-aside">Blumna</span>
        </span>
        <ul className="bs-palette">
          {SWATCHES.map((hex, i) => (
            <li key={hex} className={i < DARK ? "bs-sw is-dark" : "bs-sw"} style={{ background: hex }}>
              <span className="bs-k">{c.roles[i]}</span>
              <span>{hex}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
