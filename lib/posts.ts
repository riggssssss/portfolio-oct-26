// TODO: contenido de ejemplo. Cada case study, fecha, métrica e imagen de este
// archivo es un placeholder y tiene que sustituirse por trabajo real.
// Las métricas van entre [corchetes] a propósito: no inventar resultados.

/** Figuras de Hairline: las catorce primeras dibujadas para este portfolio con la skill
 *  hairline-create (en /public/hairline), las tres últimas del paquete npm. */
export type HairlineName =
  | "copies" | "photoshop" | "puzzle" | "pipeline" | "scan" | "seat" | "drawers"
  | "ask" | "pile" | "day" | "desk" | "charts" | "parcel" | "rack"
  | "slow" | "plot" | "terrain";

export type MediaKind = "phone" | "desktop" | "components" | "flow" | "masonry" | "editor" | "editor-done";
export type Tone = "light" | "mid" | "dark";

export type Media = {
  kind: MediaKind;
  tone: Tone;
  alt: string;
  /** Ruta a una imagen real en /public. Si existe, sustituye al placeholder. */
  src?: string;
  /** Opcional: fuerza el color de la flecha de hover. Si falta, se mide la imagen. */
  bg?: "light" | "dark";
  /** Una figura de Hairline en vez de imagen. En una `gallery`, la convierte en fila de figuras. */
  figure?: HairlineName;
  /** Escena de producto: foto de fondo con la web y el móvil grabados encima. Sustituye a `src`. */
  stage?: Stage;
  /** Una grabación sola, sin escena ni fondo: la ventana tal cual. */
  video?: Clip;
};

/** `ratio`: ancho / alto del vídeo, si no es el de la galería (1440 / 932). */
export type Clip = { src: string; poster: string; ratio?: number };
/** Sin `phone`, la web va sola y centrada. `bleed`: sola y centrada, pero pegada abajo y
 *  cortada ligeramente por ese borde (para ventanas apaisadas que, con la escena sola
 *  normal, no llegarían a salirse). Sin `web`, el móvil va solo y centrado. */
export type Stage = { bg: string; web?: Clip; phone?: Clip; bleed?: boolean };

/** Carrera en tiempo real: dos relojes que arrancan al ver la sección. `fast` llena
 *  su barra en `seconds` y dice `text`; `slow` no tiene cifra (`text` lo describe) y
 *  su barra se llena en `seconds`, una escala interna que no se muestra. */
export type Race = {
  fast: { label: string; seconds: number; text: string };
  slow: { label: string; seconds: number; text: string };
  caption: string;
};

export type Section = {
  id: string;
  title: string;
  /** Titular de la sección: una frase que cuenta algo, no una etiqueta.
   *  `title` es la etiqueta corta del índice lateral. */
  heading?: string;
  body: string[];
  media?: Media;
  /** Una segunda imagen, debajo de la principal. */
  after?: Media;
  /** Miniaturas con pie bajo la imagen principal (o en su lugar). */
  gallery?: Media[];
  /** `figure`: una figura de Hairline de /public/hairline que lo ilustra. Si
   *  algún punto la tiene, los puntos se muestran como fila de figuras. */
  points?: { title: string; text: string; figure?: HairlineName }[];
  /** Los puntos en columnas, a todo lo ancho bajo el texto, aunque no traigan figura.
   *  Cada punto puede llevar encima una imagen o grabación propia (`media`). */
  columns?: boolean;
  /** Lecturas: una línea tal como se escribe (`said`) y lo que la app entiende de ella (`got`),
   *  de lo literal a lo que deduce; la última, la conclusión. */
  readings?: { said: string; got: string[] }[];
  /** Como `points`: si alguna cifra trae `figure`, las cifras se muestran como fila. */
  stats?: { value: string; label: string; figure?: HairlineName }[];
  /** Capítulos de la grabación de `media` (ver `Steps`): `at`, el segundo en que empieza cada uno. */
  steps?: { title: string; at: number }[];
  /** Una carrera en tiempo real bajo el texto (ver `Race`). */
  race?: Race;
};

export type Post = {
  slug: string;
  date: string; // ISO
  title: string;
  caption: string;
  pinned?: boolean;
  example: boolean;
  meta: { role: string; team: string; duration: string; platform: string; status?: string };
  /** Producto publicado: se muestra en la ficha del case study. */
  site?: { label: string; href: string };
  media: Media[];
  /** Primera imagen dentro del case study, si no es la de la tarjeta (`media`), que se queda en el feed. */
  hero?: Media;
  sections: Section[];
};

export const posts: Post[] = [
  {
    // Contenido real: el PRODUCT.md y el historial de ~/note it (Expo + React Native, iOS y
    // Android), más lo que contó Adrián (2026-10-25). Diseño y desarrollo, sin URL pública aún.
    // Duración por confirmar. Sin resultados: no hay usuarios ni cifras todavía.
    slug: "note-it",
    date: "2026-10-25",
    title: "You write it, Note it sorts it",
    caption:
      "For heads that are always full. I designed and built Note it, an iOS and Android app with a single field: you write, say or photograph anything, and it sorts it and shows you only what matters today.",
    pinned: true,
    example: false,
    meta: { role: "Product Design & Development", team: "Personal project", duration: "[X] months", platform: "iOS & Android", status: "In development" },
    media: [
      {
        kind: "phone",
        tone: "light",
        src: "/img/noteit/cover.jpg",
        alt: "Note it's Home: the week, today's three things with their categories, and Tasks and Notes waiting below",
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        heading: "So much to do, and no idea where to start",
        body: [
          "Tasks, notes, errands, plans... there's always so much to do that we don't know where to start. Writing it all down is easy. The hard part comes after.",
        ],
        points: [
          { title: "Nothing says what comes first", text: "Forty things in one pile, the urgent next to the someday. Nothing tells you which one matters now.", figure: "pile" },
          { title: "You have to sort it all yourself", text: "Your planner gets the important things. The dental floss slips your mind until you're in the bathroom.", figure: "ask" },
          { title: "Your day is in pieces", text: "One app for each thing, and none brings it together simply. Your day ends up in pieces.", figure: "day" },
        ],
      },
      {
        id: "capture",
        title: "One field",
        heading: "A single field, and it takes anything",
        body: [
          "You don't have to decide where to save it, or remember where you left it. Type it however it comes out, dictate it, or take a photo of a list on paper, and Note it puts it where it belongs.",
        ],
        // Las animaciones de la app, grabadas de su build web fotograma a fotograma (30 fps) y
        // compuestas sobre el fondo de la portada; en español, su propia grabación (lib/posts.es.ts).
        media: {
          kind: "phone",
          tone: "light",
          alt: "You type it, send it, and it lands where it belongs on its own: today, tomorrow or the day you said",
          video: { src: "/img/noteit/write-en.mp4", poster: "/img/noteit/write-en.jpg" },
        },
      },
      {
        // Cómo lee la IA por dentro, con ejemplos reales del código de ~/note it (study.ts,
        // people.ts): lo que escribes, al lado de lo que entiende.
        id: "thinking",
        title: "How it thinks",
        heading: "It thinks the way your head does",
        body: [
          "When you know there's an exam on Friday, you don't just keep the date: you know you should study today. Note it does the same. Its AI reads what you write, works out what it's about and draws out what it means: dates, routines, people, the things you keep coming back to.",
        ],
        readings: [
          { said: "Logic exam on Friday", got: ["Study · Logic", "An exam, on Friday", "Today: study logic"] },
          { said: "I can't study on Thursdays", got: ["Not a task: a limit", "Study stops landing on Thursdays"] },
          { said: "Need to book the restaurant for my partner's birthday, don't forget", got: ["Your partner is Rebeca", "Rebeca's birthday is 27 December: you wrote it weeks ago", "A table is booked ahead: it sets it for 20 December, a week early"] },
        ],
      },
      {
        id: "today",
        title: "Less at once",
        heading: "What looks like a lot, in three things a day",
        body: [
          "Prepare the client meeting, study for the civil service exams, and everything else. Thinking about it all at once is overwhelming, and in my case there was so much that I'd end up doing nothing.",
          "So the app doesn't show you everything at once: out of all you have, it brings forward what matters most today, by date and urgency. The rest waits its turn. Finish one and the next comes in. A little every day, but every day.",
        ],
        media: {
          kind: "phone",
          tone: "light",
          alt: "Left, new things come in from the field as the day goes on; right, Today with three: finish one and the next comes in",
          video: { src: "/img/noteit/today-en.mp4", poster: "/img/noteit/today-en.jpg" },
        },
      },
    ],
  },
  {
    // Contenido real (contado por Adrián, 2026-12-09): tienda online de piezas de diseño de interior
    // (una tienda como cualquier otra, no muebles a medida) para un cliente,
    // blumna.com. Él hizo el desarrollo de producto, el branding y el e-commerce full stack a
    // medida, con panel de administración, métricas internas, área de usuario, seguimiento de
    // pedidos y emails (automáticos y manuales) desde la propia plataforma. No mencionar la
    // impresión 3D (petición suya). Duración y fecha, por confirmar.
    slug: "blumna",
    date: "2026-12-09",
    // Primero en el feed (petición de Adrián, 2026-12-09): fijado, y más reciente que Note it.
    pinned: true,
    title: "You pick, Blumna delivers",
    caption:
      "An online shop for interior design pieces. From the product and the branding to the full-stack e-commerce, with its own admin panel and metrics.",
    example: false,
    meta: { role: "Product, Branding & Full-stack", team: "Client project", duration: "[X] months", platform: "Web" },
    site: { label: "blumna.com", href: "https://blumna.com" },
    media: [
      {
        kind: "desktop",
        tone: "light",
        src: "/img/blumna/cover-v8.jpg",
        alt: "Blumna's home page, with the Novo lamp lit up in someone's arms",
      },
    ],
    // Dentro del case study, la primera imagen es el vídeo de la portada (el mismo de "shop");
    // la imagen fija de arriba se queda solo para la tarjeta del feed.
    hero: {
      kind: "desktop",
      tone: "light",
      alt: "Scrolling Blumna's home page, from the lit Novo lamp down to the footer",
      stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/home-web-v2.mp4", poster: "/img/blumna/home-web-v2.jpg", ratio: 16 / 9 } },
    },
    sections: [
      {
        // La filosofía, en palabras de Adrián: piezas maximalistas en una web de un minimalismo
        // exagerado; lo premium, en los cantos rectos; las curvas, solo para el logo y las piezas.
        // El vídeo: tienda-03-catalogo.mp4 entero (el set de fotos, siempre igual).
        id: "idea",
        title: "The idea",
        heading: "A minimalist web, so the product stands out",
        body: [
          "The client wanted something commercial, a premium design brand that feels trustworthy from the first visit.",
          "So I paired the maximalism of the pieces with an almost exaggerated minimalism in the web, so that all the weight and contrast goes to them.",
        ],
        columns: true,
        points: [
          {
            title: "Square corners",
            text: "No rounded corners on containers, images or buttons. That's where premium shows.",
          },
          {
            title: "Curves for the pieces",
            text: "Only the logo and the pieces are rounded. Against a geometric web they stand out, and nothing else creates visual friction.",
          },
          {
            title: "Calm motion",
            text: "On desktop, smooth scrolling with Lenis and slow, soft transitions, in a dim atmosphere without sudden changes.",
          },
        ],
        media: {
          kind: "desktop",
          tone: "light",
          alt: "Blumna's catalogue",
          stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/catalogo-web.mp4", poster: "/img/blumna/catalogo-web.jpg", ratio: 16 / 9 } },
        },
      },
      {
        // El inicio condensado y su control desde el panel (Escaparate). Imagen fija como la
        // portada: capturas/panel/17-escaparate.png sobre bg-v3, ancho 94 %, cortada abajo.
        id: "home",
        title: "Home",
        heading: "A home that never feels empty",
        body: [
          "It's a small shop that's still growing, with few products yet. So the home gathers everything it has in one place, and the shop never feels empty.",
          "From the admin panel, the client controls the images, products, texts and the order of each block. The only thing that can't be changed is the visual identity.",
        ],
        media: {
          kind: "desktop",
          tone: "light",
          src: "/img/blumna/escaparate.jpg",
          alt: "The Showcase screen in the panel, with the home's blocks in order, ready to edit",
        },
      },
      {
        id: "product",
        title: "Product page",
        heading: "Everything about a piece, on one page",
        body: [
          "The photos on one side. On the other, everything needed to decide, like the colour, the exact measurements, what comes with it and the button to add it to the cart.",
        ],
        media: {
          kind: "desktop",
          tone: "light",
          alt: "A product page, with its photos, measurements and the add-to-cart button",
          stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/novo-web-v2.mp4", poster: "/img/blumna/novo-web-v2.jpg", ratio: 16 / 9 } },
        },
      },
      {
        // Las analíticas del panel, que es lo que se ve en el vídeo (panel-06-analiticas.mp4 entero).
        // El chatbot queda en segundo plano: no hay grabación del chat.
        id: "assistant",
        title: "Analytics",
        heading: "The shop's figures, in one panel",
        body: [
          "Visitors, purchases and sales, gathered in the panel itself and always up to date.",
          "It also has an AI assistant that reads all that data. Ask it why some customers drop off just before paying, and it sums it up in seconds.",
        ],
        media: {
          kind: "desktop",
          tone: "light",
          alt: "The panel's analytics, with visitors, purchases and sales, and the assistant's button in the corner",
          stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/analiticas-web.mp4", poster: "/img/blumna/analiticas-web.jpg", ratio: 16 / 9 } },
        },
      },
      {
        // Lo que hay detrás de la tienda, según Adrián. Sin cifras: no hay resultados todavía.
        id: "platform",
        title: "Platform",
        heading: "Everything behind the shop, built from scratch",
        body: [
          "No templates. Every part was designed and built for this business, so it grows at the shop's pace.",
        ],
        columns: true,
        points: [
          // Oculto de momento: el panel de administración, con su figura.
          // { title: "Admin panel", text: "Orders, products, messages and settings, all in one place.", figure: "desk" },
          { title: "Own metrics", text: "Its own analytics, to see how customers browse and what they end up buying.", figure: "charts" },
          { title: "Customer area", text: "Each customer has an account to follow their orders and refunds.", figure: "parcel" },
          { title: "Emails", text: "Automatic notices at every key moment, manual ones from the panel, and more on the way.", figure: "rack" },
        ],
      },
    ],
  },
  {
    // Contenido real (contado por Adrián). Rol y +150 mockups confirmados; duración y fecha entre [corchetes] por confirmar.
    slug: "mockp",
    date: "2026-09-12",
    title: "You bring the design, Mockp makes it real",
    caption:
      "A mockup is only useful if it looks like yours. I designed and built Mockp, a free gallery with an editor that places your design in seconds, with all the realism it deserves.",
    example: false,
    meta: { role: "Product Design & Development", team: "Personal project", duration: "[X] months", platform: "Web" },
    site: { label: "mockp.com", href: "https://mockp.com" },
    media: [
      {
        kind: "editor",
        tone: "mid",
        src: "/img/mockp/editor.jpg",
        alt: "Mockp editor: a laptop on a wooden chair, next to the brightness, reflection and screen settings",
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        heading: "Finding the right mockup was harder than it looked",
        body: [
          "Presenting a design should be the easiest step, but it ended up being the one that cost me the most. And always for the same three reasons.",
        ],
        points: [
          { title: "Already seen", text: "The most popular mockups show up more and more often, which makes it hard for anything to feel unique.", figure: "copies" },
          { title: "Trial and error", text: "Setting each one up in Photoshop took several minutes, and the result often fell flat. Something faster was needed.", figure: "photoshop" },
          { title: "It didn't feel like me", text: "On their own, the free ones looked great, but when you put them together… Pinterest, though, knows what I like.", figure: "puzzle" },
        ],
      },
      {
        id: "idea",
        title: "The idea",
        heading: "A mockup gallery you browse like Pinterest",
        body: [
          "Mockp brings free mockups together in a Pinterest-style gallery. Seeing them side by side shows which ones suit your style, and you can try as many as you like until one feels right.",
        ],
        media: {
          kind: "masonry",
          tone: "light",
          alt: "The Pinterest-style gallery, on the web and on a phone",
          stage: {
            bg: "/img/mockp/gallery-bg-v6.jpg",
            web: { src: "/img/mockp/gallery-web-v2.mp4", poster: "/img/mockp/gallery-web.jpg" },
            phone: { src: "/img/mockp/gallery-mobile-v2.mp4", poster: "/img/mockp/gallery-mobile-v2.jpg" },
          },
        },
      },
      {
        id: "editor",
        title: "Editor",
        heading: "A built-in editor, made for this one job",
        body: [
          "Upload your design and the editor places it respecting masks, highlights and shadows. It feels real, as if you'd done it in your own Photoshop, but in a matter of seconds.",
        ],
        media: {
          kind: "editor-done",
          tone: "light",
          alt: "The Mockp editor: a design placed on a laptop, then the scene recoloured",
          stage: {
            bg: "/img/mockp/editor-bg-v5.jpg",
            web: { src: "/img/mockp/editor-web.mp4", poster: "/img/mockp/editor-web.jpg", ratio: 1440 / 1078 },
          },
        },
      },
      {
        id: "chroma",
        title: "How it works",
        heading: "All it takes: the area has to be chroma green",
        body: [
          "Every mockup marks the area to replace in chroma green. The editor detects it on its own: nothing to select, nothing to mask.",
        ],
        // La grabación del editor sola, sin fondo (petición del usuario).
        media: {
          kind: "editor",
          tone: "light",
          alt: "The Mockp editor: a template is imported and its chroma screen detected, then light and shadow are adjusted",
          video: { src: "/img/mockp/chroma-web.mp4", poster: "/img/mockp/chroma-web.jpg", ratio: 1440 / 896 },
        },
        // Capítulos del vídeo recortado (38 s): el primero desde el segundo 0 (siempre hay uno activo), los ajustes a los 17, Publish a los 29,5.
        steps: [
          { title: "Import the template and detect its chroma area", at: 0 },
          { title: "Adjust the screen's light and reflection", at: 17 },
          { title: "Save the mockup", at: 29.5 },
        ],
      },
      {
        id: "results",
        title: "Results",
        heading: "Presenting a design is the easy step again",
        body: [
          "Over 150 free mockups, and any of them is ready in ten seconds, without opening Photoshop or drawing a single mask.",
        ],
        // Tiempo real, sin cifras inventadas: Mockp tarda 10 s; Photoshop, "varios minutos"
        // (palabras de Adrián). Los 240 s de Photoshop solo fijan lo lento que avanza su barra.
        race: {
          fast: { label: "Mockp", seconds: 10, text: "Ready in 10 s" },
          slow: { label: "Photoshop", seconds: 240, text: "Several minutes" },
          caption: "Both clocks run in real time from the moment you reach this section.",
        },
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" })
    .format(new Date(iso + "T12:00:00"))
    .replace(".", "");
}
