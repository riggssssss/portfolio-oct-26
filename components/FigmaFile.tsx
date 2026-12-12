import type { ReactNode } from "react";
import { Inter } from "next/font/google";
import type { Lang } from "@/lib/i18n";

/* El archivo de Blumna tal y como se ve en Figma (petición del usuario): la ventana entera
   dibujada en código, con sus paneles y su lienzo, y dentro las pantallas de verdad. Todo
   se mide en unidades de una ventana de 1280 × 712 (--u en globals.css, sección .fg), así
   que crece y mengua como una imagen. */

const inter = Inter({ subsets: ["latin"], display: "swap" });

const B = "/img/blumna/";
const T = {
  en: {
    alt: "The shop's design file in Figma, with the desktop and mobile screens, the styles and the components",
    home: "Home", catalogue: "Catalogue", product: "Product",
    cart: "Cart", phones: ["Home / V1", "Home", "Catalogue", "Product", "Product / V2", "Menu"],
    styles: "Styles", components: "Components",
    header: "Header", gallery: "Gallery", buy: "Buy box", title: "Title", price: "Price", add: "Add to cart",
    pages: ["Cover", "Shop", "Panel", "Archive"],
  },
  es: {
    alt: "El archivo de diseño de la tienda en Figma, con las pantallas de escritorio y móvil, los estilos y los componentes",
    home: "Inicio", catalogue: "Catálogo", product: "Ficha",
    cart: "Carrito", phones: ["Inicio / V1", "Inicio", "Catálogo", "Ficha", "Ficha / V2", "Menú"],
    styles: "Estilos", components: "Componentes",
    header: "Cabecera", gallery: "Galería", buy: "Compra", title: "Título", price: "Precio", add: "Añadir al carrito",
    pages: ["Portada", "Tienda", "Panel", "Archivo"],
  },
};

function I({ d, s = 1.25, size = 16, fill }: { d: string; s?: number; size?: number; fill?: boolean }) {
  return (
    <svg className="fg-i" viewBox="0 0 16 16" style={{ width: `calc(var(--u) * ${size})`, height: `calc(var(--u) * ${size})` }} aria-hidden="true">
      <path d={d} fill={fill ? "currentColor" : "none"} stroke={fill ? "none" : "currentColor"} strokeWidth={s} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
const ICON = {
  chev: "M5 6.5l3 3 3-3",
  chevR: "M6.5 5l3 3-3 3",
  plus: "M8 3.5v9M3.5 8h9",
  frame: "M5.5 2.5v11M10.5 2.5v11M2.5 5.5h11M2.5 10.5h11",
  auto: "M3 3.5h10v9H3zM5.5 6h5M5.5 8h5M5.5 10h3",
  comp: "M8 2.2l2.6 2.6L8 7.4 5.4 4.8zM8 8.6l2.6 2.6L8 13.8l-2.6-2.6zM4.8 5.4l2.6 2.6-2.6 2.6L2.2 8zM11.2 5.4l2.6 2.6-2.6 2.6L8.6 8z",
  text: "M4 4.5V3.5h8v1M8 3.5v9M6.5 12.5h3",
  img: "M3 3.5h10v9H3zM3.5 11l3-3 2 2 2-2 2.5 2.5",
  eye: "M1.8 8S4.2 4 8 4s6.2 4 6.2 4-2.4 4-6.2 4S1.8 8 1.8 8zM8 9.6a1.6 1.6 0 1 0 0-3.2 1.6 1.6 0 0 0 0 3.2z",
  check: "M3.5 8.5l3 3 6-6.5",
  move: "M4.2 2.8l8.6 4.3-3.9 1.2-1.4 3.9z",
  rect: "M3 3.5h10v9H3z",
  pen: "M3 13l.8-3.2L10.6 3l2.4 2.4-6.8 6.8zM9.4 4.2l2.4 2.4",
  comment: "M8 2.8a5.2 5.2 0 0 0-4.6 7.6l-.6 2.8 2.8-.6A5.2 5.2 0 1 0 8 2.8z",
  play: "M5 3.5l7.5 4.5L5 12.5z",
  menu: "M2.5 4.5h11M2.5 8h11M2.5 11.5h11",
  side: "M2.5 3.5h11v9h-11zM6.5 3.5v9",
};

/* La barra de abajo, herramienta a herramienta, con su flecha si abre más. */
const TOOLS: [string, boolean][] = [
  ["M3 3.4a.5.5 0 0 1 .65-.62l9 3.3a.5.5 0 0 1 0 .94L8.9 8.5a.7.7 0 0 0-.4.4l-1.5 3.75a.5.5 0 0 1-.94-.01z", true],
  ["M5 2.5v11M11 2.5v11M2.5 5h11M2.5 11h11", true],
  ["M4 3h8a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z", true],
  ["M2.6 2.6l1.5 6.6a1 1 0 0 0 .5.65l4 2.1 3.3-3.3-2.1-4a1 1 0 0 0-.65-.5zM2.6 2.6l4.2 4.2M8.7 7.8a1.05 1.05 0 1 1-2.1 0 1.05 1.05 0 0 1 2.1 0zM9.2 12.8l3.6-3.6 1 1-3.6 3.6z", true],
  ["M3.2 5V3.2h9.6V5M8 3.2v9.6M6.2 12.8h3.6", true],
  ["M6 2.8h-.8A1.4 1.4 0 0 0 3.8 4.2v2.2c0 .9-.6 1.6-1.4 1.6.8 0 1.4.7 1.4 1.6v2.2a1.4 1.4 0 0 0 1.4 1.4H6M10 2.8h.8a1.4 1.4 0 0 1 1.4 1.4v2.2c0 .9.6 1.6 1.4 1.6-.8 0-1.4.7-1.4 1.6v2.2a1.4 1.4 0 0 1-1.4 1.4H10", true],
  ["M8 2.5a5.5 5.5 0 1 1 0 11H3.2a.7.7 0 0 1-.7-.7V8A5.5 5.5 0 0 1 8 2.5z", false],
  ["M5.6 7.2a1.7 1.7 0 1 1-3.4 0 1.7 1.7 0 0 1 3.4 0zM8.6 2l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6L6.3 4.3l1.6-.7zM9.2 11.6a1.7 1.7 0 1 1-3.4 0 1.7 1.7 0 0 1 3.4 0zM11.9 6.6l2.1 2.1-2.1 2.1-2.1-2.1z", false],
];
const MODES = [
  "M2.8 8.6C5 4.4 7.4 2 8.3 2.7 9.6 3.8 3.6 10.3 4.8 11.4c1.1 1 5.6-6 6.9-4.9 1.1.9-3 5.200-2 6.200.9.8 2.200-.9 3.500-1.800",
  "M2.500 3.200h11v3h-8v7.300h-3zM5.500 3.200v1.300M8.200 3.200v1.300M10.900 3.200v1.300M2.500 8.500h1.300M2.500 11h1.300M8 8l5.800 2.200-2.500 1-1 2.500z",
  "M8 1.900l6.100 6.100L8 14.100 1.900 8zM8 6l2 2-2 2-2-2z",
  "M4.800 5L2 8l2.800 3M11.200 5L14 8l-2.800 3M9.200 3.600L6.800 12.400",
];

type Row = { label: string; icon: string; depth: number; open?: boolean; sel?: boolean; comp?: boolean };

function Layer({ r }: { r: Row }) {
  return (
    <li className={`fg-layer${r.sel ? " is-sel" : ""}${r.comp ? " is-comp" : ""}`} style={{ paddingLeft: `calc(var(--u) * ${8 + r.depth * 16})` }}>
      <span className="fg-layer-chev">{r.open !== undefined && <I d={r.open ? ICON.chev : ICON.chevR} size={12} />}</span>
      <I d={r.icon} size={14} s={1.1} />
      <span className="fg-ell">{r.label}</span>
    </li>
  );
}

function Frame({ x, y, w, h, name, sel, children }: { x: number; y: number; w: number; h: number; name: string; sel?: boolean; children: ReactNode }) {
  const u = (n: number) => `calc(var(--u) * ${n})`;
  return (
    <div className={`fg-frame${sel ? " is-sel" : ""}`} style={{ left: u(x), top: u(y), width: u(w), height: u(h) }}>
      <span className="fg-frame-name fg-ell">{name}</span>
      <div className="fg-frame-in">{children}</div>
      {sel && (
        <>
          <i className="fg-h fg-h1" /><i className="fg-h fg-h2" /><i className="fg-h fg-h3" /><i className="fg-h fg-h4" />
        </>
      )}
    </div>
  );
}

const Img = (src: string) => <img src={`${B}fig/${src}.webp`} alt="" loading="lazy" decoding="async" />;

/** La rejilla del lienzo: columnas de 245 con 40 de calle, y filas de escritorio de 153 con 40. */
const COL = [-150, 135, 420, 705];
const ROW = [56, 249, 442, 635, 828];

/** Una pantalla de escritorio: 245 × 153. */
function Desk({ x, y, name, src }: { x: number; y: number; name: string; src: string }) {
  return <Frame x={x} y={y} w={245} h={153} name={name}>{Img(src)}</Frame>;
}

function Field({ l, v }: { l: ReactNode; v: string }) {
  return (
    <span className="fg-field">
      <span className="fg-field-l">{l}</span>
      {v}
    </span>
  );
}

function Swatch({ c, n }: { c: string; n: string }) {
  return (
    <div className="fg-paint">
      <span className="fg-field fg-field-paint">
        <i style={{ background: c }} />
        {n}
      </span>
      <span className="fg-field fg-field-pct">100<em>%</em></span>
      <I d={ICON.eye} size={16} />
    </div>
  );
}

export function FigmaFile({ lang }: { lang: Lang }) {
  const t = T[lang];
  const layers: Row[] = [
    { label: t.product, icon: ICON.frame, depth: 0, open: true, sel: true },
    { label: t.header, icon: ICON.comp, depth: 1, open: false, comp: true },
    { label: t.gallery, icon: ICON.img, depth: 1 },
    { label: t.buy, icon: ICON.auto, depth: 1, open: true },
    { label: t.title, icon: ICON.text, depth: 2 },
    { label: t.price, icon: ICON.text, depth: 2 },
    { label: t.add, icon: ICON.comp, depth: 2, comp: true },
    ...[t.home, t.cart, t.catalogue, `${t.product} / V2`, `${t.product} / V1`, `${t.home} / V1`, t.styles].map((label) => ({ label, icon: ICON.frame, depth: 0, open: false })),
  ];
  return (
    <div className="fg-wrap" role="img" aria-label={t.alt}>
      <div className={`fg ${inter.className}`} aria-hidden="true">
        {/* Lienzo */}
        <div className="fg-canvas">
          {/* Todo a la misma escala, 17 %: escritorio 1440 × 900 y móvil 390 × 844, como en un
              archivo de verdad. Cuatro columnas de 245 con 40 de calle, todas alineadas arriba.
              En el centro, las dos páginas enteras en vertical. A la izquierda, las versiones y
              el sistema. A la derecha, el móvil y el resto de pantallas. El lienzo corta las
              columnas de los lados, como a medio desplazar. */}
          <Frame x={COL[1]} y={ROW[0]} w={245} h={577} name={t.home}>{Img("inicio-largo")}</Frame>
          <Frame x={COL[2]} y={ROW[0]} w={245} h={514} name={t.product} sel>{Img("ficha")}</Frame>

          <Desk x={COL[0]} y={ROW[0]} name={t.home + " / V1"} src="inicio-v1" />
          <Desk x={COL[0]} y={ROW[1]} name={t.product + " / V1"} src="ficha-v1" />
          <Desk x={COL[0]} y={ROW[2]} name={t.product + " / V2"} src="ficha-v2" />
          <Frame x={COL[0]} y={ROW[3]} w={245} h={153} name={t.components}>
            <div className="fg-comps">
              <div className="fg-comp-row">
                <span className="fg-step">− <b>1</b> +</span>
                <span className="fg-btn">{lang === "es" ? "AÑADIR AL CARRITO" : "ADD TO CART"}</span>
              </div>
              <span className="fg-link fg-link-box">{lang === "es" ? "Ver más especificaciones" : "See more specifications"}<span>→</span></span>
            </div>
          </Frame>
          <Frame x={COL[0]} y={ROW[4]} w={245} h={153} name={t.styles}>
            <div className="fg-styles">
              <div className="fg-sw">
                {["#171615", "#4F4B47", "#76716B", "#96918A", "#F0EFEB"].map((c) => (
                  <span key={c}><i style={{ background: c }} />{c}</span>
                ))}
              </div>
              <div className="fg-type">
                <span><b className="fg-apfel">Aa</b>Apfel Grotezk</span>
                <span><b className="fg-mono">Aa</b>Geist Mono</span>
              </div>
            </div>
          </Frame>

          {(["m-home-pantalla", "m-home", "m-cat", "m-pp", "m-pp-etiqueta", "m-menu"] as const).map((src, k) => (
            <Frame key={src} x={COL[3] + (k % 3) * 86} y={ROW[0] + Math.floor(k / 3) * 183} w={66} h={143} name={t.phones[k]}>{Img(src)}</Frame>
          ))}
          <Desk x={COL[3]} y={ROW[0] + 366} name={t.catalogue} src="catalogo" />
          <Desk x={COL[3]} y={ROW[0] + 559} name={t.cart} src="carrito" />

          <div className="fg-tools">
            {TOOLS.map(([d, more], k) => (
              <span key={k} className="fg-toolset">
                <span className={k === 0 ? "fg-tool is-on" : "fg-tool"}><I d={d} size={20} s={1} /></span>
                {more && <I d={ICON.chev} size={12} s={1.4} />}
              </span>
            ))}
            <span className="fg-sep" />
            <span className="fg-modes">
              {MODES.map((d, k) => (
                <span key={k} className={k === 1 ? "is-on" : undefined}><I d={d} size={17} s={1.1} /></span>
              ))}
            </span>
          </div>
        </div>

        {/* Panel izquierdo */}
        <div className="fg-left">
          <div className="fg-l-top">
            <span><I d={ICON.menu} size={16} /><I d={ICON.chev} size={12} /></span>
            <I d={ICON.side} size={16} />
          </div>
          <div className="fg-l-file">
            <strong>Blumna <I d={ICON.chev} size={12} /></strong>
            <span>Drafts</span>
          </div>
          <div className="fg-tabs">
            <span className="is-on">File</span>
            <span>Assets</span>
          </div>
          <div className="fg-l-head">Pages <I d={ICON.plus} size={14} /></div>
          <ul className="fg-pages">
            {t.pages.map((p, k) => (
              <li key={p} className={k === 1 ? "is-on" : undefined}>{p}</li>
            ))}
          </ul>
          <div className="fg-l-head fg-l-layers">Layers</div>
          <ul className="fg-layers">
            {layers.map((r) => <Layer key={r.label} r={r} />)}
          </ul>
        </div>

        {/* Panel derecho */}
        <div className="fg-right">
          <div className="fg-r-top">
            <span className="fg-ava-set"><span className="fg-ava">A</span><I d={ICON.chev} size={12} /></span>
            <span className="fg-r-acts">
              <I d={ICON.play} size={16} />
              <span className="fg-share">Share</span>
            </span>
          </div>
          <div className="fg-r-tabs">
            <span className="is-on">Design</span>
            <span>Prototype</span>
            <span className="fg-zoom">17% <I d={ICON.chev} size={12} /></span>
          </div>
          <div className="fg-sec fg-sec-title">Frame <I d={ICON.chev} size={12} /></div>
          <div className="fg-sec">
            <div className="fg-sec-h">Position</div>
            <div className="fg-row2"><Field l="X" v="4680" /><Field l="Y" v="1240" /></div>
          </div>
          <div className="fg-sec">
            <div className="fg-sec-h">Layout</div>
            <div className="fg-row2"><Field l="W" v="1440" /><Field l="H" v="4534" /></div>
            <div className="fg-check"><i><I d={ICON.check} size={10} s={2} /></i>Clip content</div>
          </div>
          <div className="fg-sec">
            <div className="fg-sec-h">Appearance <I d={ICON.eye} size={16} /></div>
            <div className="fg-row2"><Field l="◐" v="100%" /><Field l="◜" v="0" /></div>
          </div>
          <div className="fg-sec">
            <div className="fg-sec-h">Fill <I d={ICON.plus} size={16} /></div>
            <Swatch c="#FFFFFF" n="FFFFFF" />
          </div>
          <div className="fg-sec">
            <div className="fg-sec-h">Selection colors</div>
            <Swatch c="#171615" n="171615" />
            <Swatch c="#4F4B47" n="4F4B47" />
            <Swatch c="#F0EFEB" n="F0EFEB" />
          </div>
          <div className="fg-sec fg-sec-line">Stroke <I d={ICON.plus} size={16} /></div>
          <div className="fg-sec fg-sec-line">Effects <I d={ICON.plus} size={16} /></div>
          <div className="fg-sec fg-sec-line">Export <I d={ICON.plus} size={16} /></div>
        </div>
      </div>
    </div>
  );
}
