import type { CSSProperties } from "react";
import type { HairlineName, Media as MediaT, Section } from "@/lib/posts";
import type { Lang, UI } from "@/lib/i18n";
import { BrandSheets } from "./BrandSheets";
import { Code } from "./Code";
import { FigmaFile } from "./FigmaFile";
import { Hairline } from "./Hairline";
import { Media } from "./Media";
import { Race } from "./Race";
import { Readings } from "./Readings";
import { Steps } from "./Steps";

/** Lo que cada figura muestra, para quien no la ve. */
const FIGURE_LABEL_EN: Record<HairlineName, string> = {
  copies: "A tray of identical cards, all the same mockup: whichever you pull, it is the one everybody has.",
  photoshop: "An editor's window: the cursor carries the design onto the phone while the layers panel fills, one row at a time, by hand.",
  pipeline:
    "An editor window runs the whole job: a bar finds the phone's chroma screen in a photo, the design seats into it with its glare and shadow, and a 4K file comes out.",
  puzzle: "Two ordinary jigsaw pieces: push one into the other and the knob lands on the edge, never in the hole. They don't fit.",
  scan: "A bar scans a phone on a desk: its screen, the chroma area, lights up as the bar passes; the desk around it never does.",
  seat: "Your design hovers over a phone's screen and comes down into it; seated, it takes the glass's light and shadow.",
  drawers: "A cabinet of drawers full of finished mockups: the one under the pointer slides out, ready to use.",
  slow: "Crates riding a belt through a gate: mockups coming off the line, ready in seconds.",
  plot: "A bar chart whose bars all stand at zero: what a mockup costs.",
  terrain: "A field of pillars rising around the pointer: a gallery of more than 150 mockups.",
  ask: "A blank card hovers over three trays, a task, a note and a list: it leans towards one, but it won't land until you choose.",
  pile: "Forty cards in one pile: pull one out and every card above it shifts.",
  day: "A round plate, the day, broken into three pieces, a list, a note and a routine: push them together and a crack always stays.",
  desk: "A desk organiser with four compartments, orders, products, messages and settings: the one under the pointer lifts what it holds.",
  charts: "An analytics board, a week of stacked bars and a pie chart: the bar under the pointer opens, lifting its visits off what was bought.",
  parcel: "A parcel on a looped track with four stops, placed, shipped, delivered and, round the back, refund: it follows the pointer.",
  rack: "A letter rack of envelopes: the one under the pointer stands up to be read, and the rest lean away in turn.",
};
const FIGURE_LABEL_ES: Record<HairlineName, string> = {
  copies: "Una bandeja de tarjetas idénticas, todas el mismo mockup: cojas la que cojas, es la que tiene todo el mundo.",
  photoshop: "La ventana de un editor: el cursor lleva el diseño hasta el móvil mientras el panel de capas se llena, una a una, a mano.",
  pipeline:
    "Una ventana de editor hace todo el trabajo: una barra encuentra en la foto la pantalla croma del móvil, el diseño encaja en ella con su reflejo y su sombra, y sale un archivo 4K.",
  puzzle: "Dos piezas de puzle normales: al empujar una contra la otra, la pestaña choca con el borde y nunca entra en el hueco. No encajan.",
  scan: "Una barra escanea un móvil sobre una mesa: su pantalla, la zona croma, se ilumina al pasar; la mesa de alrededor, nunca.",
  seat: "Tu diseño flota sobre la pantalla de un móvil y baja hasta encajar; ya colocado, toma la luz y la sombra del cristal.",
  drawers: "Una cajonera llena de mockups terminados: el cajón bajo el puntero se abre, listo para usar.",
  slow: "Cajas sobre una cinta que cruzan una puerta: mockups saliendo de la línea, listos en segundos.",
  plot: "Un gráfico de barras con todas a cero: lo que cuesta un mockup.",
  terrain: "Un campo de columnas que se alzan alrededor del puntero: una galería de más de 150 mockups.",
  ask: "Una tarjeta en blanco flota sobre tres bandejas, una tarea, una nota y una lista: se inclina hacia una, pero no cae hasta que eliges.",
  pile: "Cuarenta tarjetas en una pila: al sacar una, todas las de encima se mueven.",
  day: "Un plato redondo, el día, partido en tres trozos, una lista, una nota y una rutina: al juntarlos siempre queda una grieta.",
  desk: "Un organizador de escritorio con cuatro compartimentos, pedidos, productos, mensajes y ajustes: el que queda bajo el puntero levanta lo que guarda.",
  charts: "Un panel de analíticas, una semana de barras apiladas y un gráfico de tarta: la barra bajo el puntero se abre y separa las visitas de lo que se compró.",
  parcel: "Un paquete en un circuito con cuatro paradas, pedido, enviado, entregado y, por detrás, reembolso: sigue al puntero.",
  rack: "Un portacartas con sobres: el que queda bajo el puntero se levanta para leerse y los demás se apartan uno tras otro.",
};

/** Imagen del case study con su pie: el pie es el alt, en el tono de la ficha.
 *  Con `figure`, una figura de Hairline a todo lo ancho en lugar de la imagen. */
function Figure({ m, label, quiet }: { m: MediaT; label?: string; quiet?: boolean }) {
  return (
    <figure className="cs-figure">
      {m.figure ? <Hairline name={m.figure} label={label ?? m.alt} /> : <Media media={m} />}
      <figcaption className={quiet ? "sr-only" : undefined}>{m.alt}</figcaption>
    </figure>
  );
}

/** Una sección = un capítulo a lo ancho del escenario: el titular y, debajo, el
 *  texto y lo que lo prueba (puntos, cifras); después las
 *  imágenes, que ocupan las dos columnas o se salen de la pantalla. Si los
 *  puntos traen figura, pasan a ser una fila de figuras a todo lo ancho. */
/** `lead`: el capítulo se compone como la cabecera (petición del usuario): el titular
 *  justo encima de la imagen, el texto debajo a todo lo ancho y, después, los puntos.
 *  Solo si el capítulo trae una imagen suelta (sin pasos). */
export function CaseSection({ s, lang, t, lead, sub }: { s: Section; lang: Lang; t: UI; lead?: boolean; sub?: boolean }) {
  const FIGURE_LABEL = lang === "es" ? FIGURE_LABEL_ES : FIGURE_LABEL_EN;
  // Un capítulo con partes: su titular y, debajo, cada parte con el suyo, más pequeño.
  if (s.sub)
    return (
      <section id={s.id} className="cs-section cs-part" aria-labelledby={`h-${s.id}`}>
        <h2 id={`h-${s.id}`} className="cs-h2">
          {s.heading ?? s.title}
        </h2>
        {s.sub.map((x) => (
          <CaseSection key={x.id} s={x} lang={lang} t={t} sub />
        ))}
      </section>
    );
  if (s.layout === "editorial") return <Editorial s={s} lang={lang} sub={sub} />;
  const H = sub ? "h3" : "h2";
  const leadMedia = (lead || s.layout === "lead") && s.media && !s.steps ? s.media : undefined;
  const figured = s.columns || s.points?.some((pt) => pt.figure);
  const figuredStats = s.stats?.some((st) => st.figure);
  return (
    <section id={s.id} className={leadMedia ? "cs-section cs-lead" : "cs-section"} aria-labelledby={`h-${s.id}`}>
      <div className="cs-chapter">
        <H id={`h-${s.id}`} className={sub ? "cs-h3" : "cs-h2"}>
          {s.heading ?? s.title}
        </H>
        {leadMedia && <Figure m={leadMedia} label={leadMedia.figure && FIGURE_LABEL[leadMedia.figure]} quiet />}
        <div className="cs-chapter-body">
          {s.body.map((p, k) => (
            <p key={k} className="cs-p">
              {p}
            </p>
          ))}
          {s.points && !figured && (
            <ul className="cs-list">
              {s.points.map((pt) => (
                <li key={pt.title}>
                  <p className="cs-list-title">{pt.title}</p>
                  <p className="cs-list-text">{pt.text}</p>
                </li>
              ))}
            </ul>
          )}
          {s.readings && <Readings readings={s.readings} t={t} />}
          {s.stats && !figuredStats && (
            <dl className="cs-list cs-stats">
              {s.stats.map((st) => (
                <div key={st.label}>
                  <dt>{st.label}</dt>
                  <dd className="num">{st.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
      {s.code && <Code code={s.code} lang={lang} />}
      {figured && (
        <ul className={s.points!.length === 4 ? "cs-points cs-points-4" : "cs-points"}>
          {s.points!.map((pt) => (
            <li key={pt.title}>
              {pt.figure && <Hairline name={pt.figure} label={FIGURE_LABEL[pt.figure]} />}
              {pt.media && <Media media={pt.media} />}
              <p className="cs-list-title">{pt.title}</p>
              <p className="cs-list-text">{pt.text}</p>
            </li>
          ))}
        </ul>
      )}
      {figuredStats && (
        <ul className="cs-points">
          {s.stats!.map((st) => (
            <li key={st.label}>
              {st.figure && <Hairline name={st.figure} label={FIGURE_LABEL[st.figure]} />}
              <p className="cs-stat-value num">{st.value}</p>
              <p className="cs-list-text">{st.label}</p>
            </li>
          ))}
        </ul>
      )}
      {s.race && <Race race={s.race} lang={lang} replay={t.replay} />}
      {s.steps && s.media ? (
        <Steps media={s.media} steps={s.steps} />
      ) : (
        s.media && !leadMedia && <Figure m={s.media} label={s.media.figure && FIGURE_LABEL[s.media.figure]} />
      )}
      {s.after && <Figure m={s.after} />}
      {s.gallery?.every((m) => m.figure) && (
        <ul className="cs-points">
          {s.gallery.map((m) => (
            <li key={m.alt}>
              <Hairline name={m.figure!} label={FIGURE_LABEL[m.figure!]} />
              <p className="cs-list-title">{m.alt}</p>
            </li>
          ))}
        </ul>
      )}
      {s.gallery && !s.gallery.every((m) => m.figure) && (
        <div className="cs-rail" tabIndex={0} role="region" aria-label={`${s.title}: ${t.images}`}>
          {s.gallery.map((m, k) => (
            <Figure key={k} m={m} />
          ))}
        </div>
      )}
    </section>
  );
}

/** Capítulo editorial (petición del usuario): el titular, el texto en dos columnas
 *  y una sola fila de imagen, a lo ancho. Con `after`, por parejas: dos columnas,
 *  cada una con su imagen y, debajo, su párrafo. */
function Editorial({ s, lang, sub }: { s: Section; lang: Lang; sub?: boolean }) {
  const H = sub ? "h3" : "h2";
  return (
    // `heading: ""`: sin titular a la vista; la sección se nombra con su título.
    <section id={s.id} className="cs-section cs-ed" {...(s.heading === "" ? { "aria-label": s.title } : { "aria-labelledby": `h-${s.id}` })}>
      {s.heading !== "" && (
        <H id={`h-${s.id}`} className={sub ? "cs-h3" : "cs-h2"}>
          {s.heading ?? s.title}
        </H>
      )}
      {s.after ? (
        // Por parejas: cada imagen, con su párrafo debajo (media → body[0], after → body[1]).
        <div className="cs-ed-cols cs-ed-pairs">
          {[s.media, s.after].map((m, k) => (
            <div key={k} className="cs-ed-pair">
              {m && <Figure m={m} quiet />}
              <p className="cs-p">{s.body[k]}</p>
            </div>
          ))}
        </div>
      ) : (
        <>
          {s.body.length > 0 && (
            <div className="cs-ed-cols">
              {s.body.map((p, k) => (
                <p key={k} className="cs-p">
                  {p}
                </p>
              ))}
            </div>
          )}
          {s.stack && (
            <div className="cs-stack">
              {s.stack.map((g) => (
                <div key={g.label} className="cs-stack-group">
                  {!g.scores && <h3 className="cs-stack-label">{g.label}</h3>}
                  {g.text && <p className="cs-p">{g.text}</p>}
                  <dl className={g.scores ? "cs-scores" : undefined} style={g.scores ? ({ "--scores-bg": g.scores } as CSSProperties) : undefined}>
                    {g.items.map((x) => (
                      <div key={x.role} data-quiet={x.quiet || undefined} style={g.scores && !x.quiet ? ({ "--score": `${x.name}%` } as CSSProperties) : undefined}>
                        <dt>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          {x.logo && <img src={x.logo} alt="" />}
                          {x.name}
                        </dt>
                        <dd>{x.role}</dd>
                      </div>
                    ))}
                  </dl>
                  {g.scores && <p className="cs-stack-label">{g.label}</p>}
                  {g.code && <Code code={g.code} lang={lang} />}
                </div>
              ))}
            </div>
          )}
          {s.figma ? <FigmaFile lang={lang} /> : s.brand ? <BrandSheets lang={lang} /> : s.media && <Figure m={s.media} quiet />}
          {s.note && <p className="cs-p cs-note">{s.note}</p>}
        </>
      )}
    </section>
  );
}
