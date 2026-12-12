// TODO: contenido de ejemplo. Cada case study, fecha, métrica e imagen de este
// archivo es un placeholder y tiene que sustituirse por trabajo real.
// Las métricas van entre [corchetes] a propósito: no inventar resultados.

import type { CodeSet } from "./code";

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

/** Fragmentos de código (lib/code.ts) en una ventana sobre el fondo del proyecto (`bg`); `tint`,
 *  el color de los valores. Solo se ven en la vista de frontend (lib/view.ts). */
export type CodeBlock = { set: CodeSet; bg: string; tint: string };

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
  /** Las partes de un capítulo: se ven dentro de él, con titulares más pequeños, y en el
   *  índice solo aparece el capítulo. */
  sub?: Section[];
  /** Miniaturas con pie bajo la imagen principal (o en su lugar). */
  gallery?: Media[];
  /** `figure`: una figura de Hairline de /public/hairline que lo ilustra. Si
   *  algún punto la tiene, los puntos se muestran como fila de figuras. */
  points?: { title: string; text: string; figure?: HairlineName; media?: Media }[];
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
  /** `editorial` (petición del usuario): el titular, el texto en dos columnas y una
   *  sola fila de imagen a lo ancho. `lead`: como la cabecera, el titular justo encima
   *  de la imagen y el texto debajo. */
  layout?: "editorial" | "lead";
  /** Capítulo editorial: en lugar de imagen, las láminas de identidad de Blumna,
   *  hechas en código (ver `BrandSheets`). */
  brand?: boolean;
  /** El archivo de Figma dibujado en código (components/FigmaFile.tsx). */
  figma?: boolean;
  /** Solo en la vista de frontend, al final del capítulo: fragmentos de código. */
  code?: CodeBlock;
  /** Un comentario personal bajo la imagen (capítulo editorial). */
  note?: string;
  /** Capítulo editorial técnico: las tecnologías por grupos, cada grupo una columna con
   *  sus cajas (nombre y papel) y, debajo, su párrafo (`text`). */
  /** Con `scores` (el fondo del proyecto), las cajas del grupo son formas redondas con la cifra dentro. `quiet`, una
   *  medida que no es una nota: se llena entero. */
  stack?: { label: string; scores?: string; items: { name: string; role: string; quiet?: boolean; logo?: string }[]; text?: string; code?: CodeBlock }[];
};

export type Post = {
  slug: string;
  date: string; // ISO
  title: string;
  caption: string;
  pinned?: boolean;
  /** Oculto: fuera del feed y su URL da 404. El contenido se conserva. */
  hidden?: boolean;
  example: boolean;
  /** `roleFrontend`: el rol en la vista de frontend (lib/view.ts). */
  meta: { role: string; roleFrontend?: string; team: string; duration: string; platform: string; status?: string };
  /** Producto publicado: se muestra en la ficha del case study. */
  site?: { label: string; href: string };
  media: Media[];
  /** Primera imagen dentro del case study, si no es la de la tarjeta (`media`), que se queda en el feed. */
  hero?: Media;
  /** El dibujo del pie del caso anterior: el fondo de este proyecto, que se ve a través de sus rayas (valor de `background`). */
  foot?: string;
  sections: Section[];
};

const allPosts: Post[] = [
  {
    // Contenido real: el PRODUCT.md y el historial de ~/note it (Expo + React Native, iOS y
    // Android), más lo que contó Adrián (2026-10-25). Diseño y desarrollo, sin URL pública aún.
    // Duración por confirmar. Sin resultados: no hay usuarios ni cifras todavía.
    slug: "note-it",
    foot: "url(/img/noteit/foot.jpg) center / cover",
    date: "2026-10-25",
    title: "Note it, one field that organises the day",
    caption:
      "I designed and developed Note it, an iOS and Android app built around a single field. Text, voice or a photo goes in, and the app organises it and shows only what is relevant today.",
    pinned: true,
    example: false,
    meta: { role: "Product Design & Development", roleFrontend: "Frontend Development & Product Design", team: "Personal project", duration: "[X] months", platform: "iOS & Android", status: "In development" },
    media: [
      {
        kind: "phone",
        tone: "light",
        src: "/img/noteit/cover.jpg",
        alt: "Note it's Home screen: the week, today's three tasks with their categories, and Tasks and Notes below",
      },
    ],
    sections: [
      {
        id: "problem",
        title: "Problem",
        heading: "Too many pending items, and no clear place to start",
        body: [
          "Tasks, notes, errands and plans accumulate faster than they can be dealt with. Recording them is simple, but deciding what to do first is where most tools fall short.",
        ],
        points: [
          { title: "No sense of priority", text: "Urgent and long-term items sit in the same list, with nothing to indicate which one matters now.", figure: "pile" },
          { title: "Sorting is left to the user", text: "Important commitments go into the planner, while the smaller ones are easily forgotten.", figure: "ask" },
          { title: "A fragmented day", text: "Each type of item lives in a different app, and none of them brings everything together.", figure: "day" },
        ],
      },
      {
        id: "capture",
        title: "One field",
        heading: "One field that accepts any input",
        body: [
          "There is no need to choose where something belongs or to remember where it was saved. It can be typed freely, dictated or captured from a paper list, and Note it files it in the right place.",
        ],
        // Las animaciones de la app, grabadas de su build web fotograma a fotograma (30 fps) y
        // compuestas sobre el fondo de la portada; en español, su propia grabación (lib/posts.es.ts).
        media: {
          kind: "phone",
          tone: "light",
          alt: "An entry is typed and sent, and it is placed automatically: today, tomorrow or on the date given",
          video: { src: "/img/noteit/write-en.mp4", poster: "/img/noteit/write-en.jpg" },
        },
      },
      {
        // Cómo lee la IA por dentro, con ejemplos reales del código de ~/note it (study.ts,
        // people.ts): lo que escribes, al lado de lo que entiende.
        id: "thinking",
        title: "How it thinks",
        heading: "It interprets intent, not only dates",
        body: [
          "Knowing there is an exam on Friday implies studying beforehand, not just remembering the date. Note it applies the same reasoning: its AI reads each entry, identifies what it refers to and infers what follows from it, including dates, routines, people and recurring topics.",
        ],
        readings: [
          { said: "Logic exam on Friday", got: ["Study · Logic", "An exam, on Friday", "Today: study logic"] },
          { said: "I can't study on Thursdays", got: ["Not a task, but a constraint", "Study is no longer scheduled on Thursdays"] },
          { said: "Need to book the restaurant for my partner's birthday, don't forget", got: ["Partner identified as Rebeca", "Rebeca's birthday is on 27 December, noted weeks earlier", "Tables are booked in advance, so it is scheduled for 20 December"] },
        ],
        code: { set: "note-it", bg: "url(/img/noteit/foot.jpg) center / cover", tint: "#2f7f89" },
      },
      {
        id: "today",
        title: "Focus",
        heading: "Three priorities a day instead of the full list",
        body: [
          "Client meetings, exam preparation and everything else compete for attention at the same time. Seeing it all together is overwhelming, and in my own experience it often led to doing nothing at all.",
          "For that reason, the app does not show everything at once. It brings forward what matters most today, by date and urgency, and the rest waits its turn. When one item is completed, the next takes its place. Steady progress, every day.",
        ],
        media: {
          kind: "phone",
          tone: "light",
          alt: "On the left, new entries arrive through the field during the day. On the right, Today shows three items, and completing one brings in the next",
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
    // El mismo fondo, por su franja con más color: arriba es casi blanco y las rayas no se verían.
    foot: "url(/img/blumna/bg-v3.jpg) 61% 80% / auto 214%",
    date: "2026-12-09",
    // Primero en el feed (petición de Adrián, 2026-12-09): fijado, y más reciente que Note it.
    pinned: true,
    title: "Blumna, interior design e-commerce",
    caption:
      "An online shop for interior design pieces. I was responsible for the product, the branding and the full-stack e-commerce, including a custom admin panel and metrics.",
    example: false,
    meta: { role: "Product, Branding & Full-stack", roleFrontend: "Full Stack & Product Design", team: "Client project", duration: "[X] months", platform: "Web" },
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
        // Abre el caso como contexto, lo que pedía el cliente (orden acordado con el usuario).
        // La filosofía, en palabras de Adrián: piezas maximalistas en una web de un minimalismo
        // exagerado; lo premium, en los cantos rectos; las curvas, solo para el logo y las piezas.
        // El vídeo: tienda-03-catalogo.mp4 entero (el set de fotos, siempre igual).
        id: "idea",
        title: "Context",
        heading: "A minimalist website that lets the product stand out",
        // Estructura editorial (petición del usuario): el texto en dos columnas y una sola
        // fila de imagen, el catálogo a lo ancho. Las capturas punto-* siguen en
        // public/img/blumna, sin uso.
        layout: "editorial",
        body: [
          "The client started from scratch and wanted to sell online, with a premium brand that conveys trust from the start.",
          "The combination of maximalist pieces and an utterly minimal website places all the attention on the pieces themselves.",
        ],
        // Comentario personal bajo la imagen (petición del usuario).
        note: "I have always believed that contrast is what draws the eye to exactly what deserves attention.",
        media: {
          kind: "desktop",
          tone: "light",
          alt: "Blumna's catalogue",
          stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/catalogo-web.mp4", poster: "/img/blumna/catalogo-web.jpg", ratio: 16 / 9 } },
        },
      },
      {
        // La identidad, hecha en código (BrandSheets): las tipografías con su nombre y el logo con la
        // paleta.
        id: "identity",
        title: "Identity",
        heading: "An identity of straight lines, where only the logo and the pieces curve",
        layout: "editorial",
        brand: true,
        body: [
          "Apfel Grotezk carries almost all of the text, in regular for reading and in mittel for the titles of the panels.",
          "Geist Mono is kept for the product label alone, and apart from the logo there is not a single rounded corner.",
        ],
      },
      {
        // Proceso, de vuelta (petición del usuario, 2026-12-12), con el archivo de Figma dibujado en código.
        id: "process",
        title: "Process",
        heading: "A middle ground between the familiar and the surprising",
        layout: "editorial",
        body: [
          "For the home page I hesitated between an artistic catalogue, with plenty of content, and something simple that led straight to the pieces. I made a hybrid, with a large visual cover that already links to the catalogue.",
          "For the product page I weighed the traditional image carousel against a horizontal scroll, which risked an unpleasant surprise. That became a hybrid too, with large images in the usual vertical scroll.",
        ],
        figma: true,
      },
      {
        // La tienda, en un solo capítulo con sus partes (`sub`): en el índice cuenta como una.
        id: "shop",
        title: "The shop",
        heading: "Everything in sight, from the home page to the product",
        body: [],
        sub: [
          {
            // El inicio condensado y su control desde el panel (Escaparate). Imagen fija como la
            // portada: capturas/panel/17-escaparate.png sobre bg-v3, ancho 94 %, cortada abajo.
            id: "home",
            title: "Home",
            // Sin titular (petición del usuario): va justo bajo el de La tienda.
            heading: "",
            // Por parejas (petición del usuario): el inicio con el vídeo de la portada (el del hero) y el panel
            // con el Escaparate, cada uno bajo su párrafo.
            layout: "editorial",
            body: [
              "A catalogue that is still small and growing, gathered in one place so the shop never looks empty.",
              "From the panel, the client adapts the home to each season.",
            ],
            media: {
              kind: "desktop",
              tone: "light",
              alt: "Scrolling Blumna's home page, from the lit Novo lamp down to the footer",
              // La misma grabación que el hero, a 1280 px (Lanczos): en media columna, Safari
              // la reduce menos y se ve más nítida.
              stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/home-web-pair.mp4", poster: "/img/blumna/home-web-pair.jpg", ratio: 16 / 9 } },
            },
            after: {
              kind: "desktop",
              tone: "light",
              // Compuesta sobre el fondo de la escena de al lado: la ventana centrada en vertical,
              // el mismo aire arriba, abajo y a la izquierda, saliéndose por la derecha (17-escaparate.png, sin barra lateral).
              src: "/img/blumna/escaparate-pair.jpg",
              alt: "The Showcase screen in the panel, with the home's blocks in order, ready to edit",
            },
          },
          {
            id: "product",
            title: "Product page",
            heading: "The product page",
            // Editorial (petición del usuario): el texto en dos columnas bajo el titular y,
            // debajo, el vídeo de la ficha a lo ancho.
            layout: "editorial",
            body: [
              "As in any e-commerce, the product page brings together the colour, the exact dimensions, what is included and the add-to-cart button. I made sure all of it is visible at first glance and never leaves the screen while scrolling.",
              "The images, large and placed in a centred position, are what I chose to prioritise. They make use of the automatic instinct to scroll, so they can be browsed dynamically and catch attention from the very first moment.",
            ],
            media: {
              kind: "desktop",
              tone: "light",
              alt: "A product page, with its photos, measurements and the add-to-cart button",
              stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/novo-web-v2.mp4", poster: "/img/blumna/novo-web-v2.jpg", ratio: 16 / 9 } },
            },
          },
          {
            // La tienda en el móvil (petición del usuario): por parejas, como el inicio. Grabaciones
            // del iPhone del 11-12-2026 (ScreenRecording 08-58-28 y 08-59-13), sin barra de estado
            // ni barra de Safari, a 720 px, y sin los tramos que enseñan "Sobre blumna" o el material.
            // inicio: 0–7,9 s + 15–33,5 s. ficha: 0–8,3 s (menú, Lámparas, Novo) + 32,1–38,4 s (buscador).
            id: "mobile",
            title: "Mobile",
            heading: "On a phone, the shop feels like a native app",
            layout: "editorial",
            body: [
              "Browsing the home page.",
              "Browsing the catalogue.",
            ],
            media: {
              kind: "phone",
              tone: "light",
              alt: "Scrolling Blumna's home page on a phone, through the lamps and the plant pots",
              stage: { bg: "/img/blumna/bg-v3.jpg", phone: { src: "/img/blumna/movil-inicio-v2.mp4", poster: "/img/blumna/movil-inicio-v2.jpg", ratio: 720 / 1288 } },
            },
            after: {
              kind: "phone",
              tone: "light",
              alt: "Opening the lamps from the menu on a phone, then the Novo lamp",
              stage: { bg: "/img/blumna/bg-v3.jpg", phone: { src: "/img/blumna/movil-ficha-v2.mp4", poster: "/img/blumna/movil-ficha-v2.jpg", ratio: 720 / 1288 } },
            },
          },
          /* Oculta (petición del usuario, 2026-12-11): los tres ejemplos no le gustaban.
          {
            // Microinteracciones (petición del usuario): tres grabaciones de blumna.com, recortadas en
            // cuadrado, en una sola fila. Sin visitas contadas ni pedidos.
            id: "interactions",
            title: "Interactions",
            heading: "Small gestures that guide the purchase",
            body: [
              "I animated what helps the customer decide, so every movement adds a piece of information.",
            ],
            columns: true,
            points: [
              { title: "The total, on hover", text: "When hovered, the button fills with the chosen colour and shows the total to pay.", media: { kind: "desktop", tone: "light", alt: "Raising the quantity and hovering over the add-to-cart button, which fills with green and shows the total", video: { src: "/img/blumna/micro-compra.mp4", poster: "/img/blumna/micro-compra.jpg" } } },
              { title: "Pick the light's colour", text: "The colour of the light is chosen in a sheet that opens right by the button, on the same page.", media: { kind: "desktop", tone: "light", alt: "Adding the lamp opens a sheet with four colours for its light", video: { src: "/img/blumna/micro-luz.mp4", poster: "/img/blumna/micro-luz.jpg" } } },
              { title: "The piece, in use", text: "In the catalogue, hovering shows the piece in a real space and reveals the save button.", media: { kind: "desktop", tone: "light", alt: "Hovering over the lamp in the catalogue swaps its photo for one of someone holding it lit", video: { src: "/img/blumna/micro-cat.mp4", poster: "/img/blumna/micro-cat.jpg" } } },
            ],
          },
          */
        ],
      },
      /* Oculta (petición del usuario, 2026-12-11): faltan capturas de los datos guardados y del pago.
      {
        // La cuenta primero (petición del usuario): con ella, el pago va más rápido. Capturas de
        // blumna.com (la venta aún está cerrada): el panel de crear cuenta y el carrito (08-carrito.png).
        id: "account",
        title: "Account",
        heading: "An account that keeps the details for a faster checkout",
        layout: "editorial",
        body: [
          "Customers create their account with Google or with their email, and keep their shipping details in it for the next purchase.",
          "When placing the order, those details fill in on their own and express payment comes first, for as little friction as possible.",
        ],
        media: {
          kind: "desktop",
          tone: "light",
          src: "/img/blumna/cuenta-pair.jpg",
          alt: "The create-account panel, with Google sign-in or name, email and password",
        },
        after: {
          kind: "desktop",
          tone: "light",
          src: "/img/blumna/carrito-pair.jpg",
          alt: "The cart, with free shipping unlocked and the button to place the order",
        },
      },
      */
      {
        // Seguimiento del pedido en la cuenta (Pagado → Preparando → Enviado, con transportista y número)
        // y un correo en cada cambio (server/mail.ts). Los dos correos, generados en local con la
        // plantilla real y un pedido de muestra; no se envió nada.
        id: "tracking",
        title: "After the purchase",
        heading: "Every order, followed step by step",
        layout: "editorial",
        body: [
          "Customers can create an account, with Google or with their email, that keeps their orders and shipping details for the next purchase.",
          "In it they see where each order stands, with its tracking number, and every change of status also reaches their inbox automatically.",
        ],
        media: {
          kind: "desktop",
          tone: "light",
          src: "/img/blumna/correos.jpg",
          alt: "Two of the shop's emails, one confirming the payment and one saying the order is on its way",
        },
      },
      {
        // Las analíticas del panel, que es lo que se ve en el vídeo (panel-06-analiticas.mp4 entero).
        // El chatbot queda en segundo plano: no hay grabación del chat.
        id: "assistant",
        title: "Panel",
        // Dos columnas de texto (petición del usuario) y la grabación debajo, a lo ancho.
        layout: "editorial",
        heading: "The shop's data, with an assistant that explains it",
        body: [
          "Beyond sales, the panel records how each customer browses, which pieces they look at, where they hesitate and when they leave.",
          "An AI assistant works on that data. Asked something like why some customers abandon checkout, it replies with a summary in seconds.",
        ],
        // Comentario personal bajo la imagen (petición del usuario).
        note: "It is not enough for a website to work and look good. It should also let the customer be studied in practice, beyond theory, to learn whether a product works, appeals or is priced right.",
        media: {
          kind: "desktop",
          tone: "light",
          alt: "The panel's analytics, with visitors, purchases and sales, and the assistant's button in the corner",
          stage: { bg: "/img/blumna/bg-v3.jpg", bleed: true, web: { src: "/img/blumna/analiticas-web.mp4", poster: "/img/blumna/analiticas-web.jpg", ratio: 16 / 9 } },
        },
      },
      /* Oculta (acordado con el usuario, 2026-12-11): repetía Panel y Tras la compra.
      {
        // Lo que hay detrás de la tienda, según Adrián. Sin cifras: no hay resultados todavía.
        id: "platform",
        title: "Platform",
        heading: "The platform behind the shop, built from scratch",
        body: [
          "No templates were used. Every part was designed and developed for this business, so the platform can scale with the shop.",
        ],
        columns: true,
        points: [
          // Oculto de momento: el panel de administración, con su figura.
          // { title: "Admin panel", text: "Orders, products, messages and settings, all in one place.", figure: "desk" },
          { title: "Custom analytics", text: "Analytics built in-house, showing how customers browse and what they purchase.", figure: "charts" },
          { title: "Customer area", text: "Each customer has an account to track orders and refunds.", figure: "parcel" },
          { title: "Emails", text: "Automated notifications at each key step, manual messages from the panel, and further types in development.", figure: "rack" },
        ],
      },
      */
      {
        // Lo técnico (petición del usuario), para quien lo lea como frontend. Tecnologías y
        // decisiones sacadas del código de la tienda (package.json, server/stripe.ts,
        // server/account.ts, server/mail.ts, src/shop), solo leído.
        id: "stack",
        title: "Under the hood",
        heading: "React and TypeScript at the front, Supabase and Stripe behind",
        layout: "editorial",
        body: [],
        stack: [
          {
            label: "Front end",
            items: [
              { name: "React 19", logo: "/img/tech/react.svg", role: "Interface" },
              { name: "TypeScript", logo: "/img/tech/typescript.svg", role: "All the code" },
              { name: "Vite", logo: "/img/tech/vite.svg", role: "Build" },
              { name: "Lenis", logo: "/img/tech/lenis.svg", role: "Smooth scrolling" },
            ],
            text: "The whole shop is written in TypeScript, and the interface and the server share the same types. Catalogue photos load as they come into view, so they are not all downloaded at once. The cover opens with an animation I programmed myself, and Lenis smooths the scrolling whenever the browser can keep it fluid.",
            code: { set: "blumna-front", bg: "url(/img/blumna/bg-v3.jpg) center / cover", tint: "#7a7238" },
          },
          {
            label: "Back end and services",
            items: [
              { name: "Supabase", logo: "/img/tech/supabase.svg", role: "Data and accounts" },
              { name: "Stripe", logo: "/img/tech/stripe.svg", role: "Payments" },
              { name: "Resend", logo: "/img/tech/resend.svg", role: "Transactional email" },
              { name: "Vercel", logo: "/img/tech/vercel.svg", role: "Hosting" },
            ],
            text: "Behind it runs a server I wrote in TypeScript on Node, deployed on Vercel. Orders, customer accounts and visits are stored in a Supabase PostgreSQL database closed to the browser, so only the server can read them. The server also calculates the total before Stripe charges it, so the price never depends on what the browser sends. Resend takes care of the emails.",
            code: { set: "blumna-back", bg: "url(/img/blumna/bg-v3.jpg) center / cover", tint: "#7a7238" },
          },
          {
            // Lighthouse 12 sobre blumna.com, 11-12-2026, modo ordenador, mediana de siete pasadas. El
            // móvil salió en 63 con 6,9 s: no se enseña hasta que la tienda sirva la portada más pequeña.
            label: "Analysed with Lighthouse",
            scores: "url(/img/blumna/bg-v3.jpg) 50% 20% / cover",
            items: [
              { name: "96", role: "Performance" },
              { name: "100", role: "Accessibility" },
              { name: "100", role: "Best practices" },
              { name: "1.2 s", role: "Main image load", quiet: true },
            ],
          },
        ],
      },
      /* Oculta (petición del usuario, 2026-12-12).
      {
        // Lo que falta. La causa es real (Lighthouse en móvil, 63 y 6,9 s); la nota no se enseña.
        id: "reflection",
        title: "Reflection",
        heading: "The next step is a faster shop on phones",
        layout: "editorial",
        body: [
          "On a phone, the shop loads more slowly than I would like, because the cover photo is too heavy and starts to download late. Fixing it is the first thing I want to improve.",
          "The panel is ready to record how each customer browses. That data will show which decisions work and which need another look, once the shop starts selling.",
        ],
      },
      */
    ],
  },
  {
    // Contenido real (contado por Adrián). Rol y +150 mockups confirmados; duración y fecha entre [corchetes] por confirmar.
    slug: "mockp",
    hidden: true,
    date: "2026-09-12",
    title: "Mockp, realistic mockups in seconds",
    caption:
      "A mockup is only useful if it suits the design it presents. I designed and developed Mockp, a free gallery with an editor that places a design in seconds, with full realism.",
    example: false,
    meta: { role: "Product Design & Development", roleFrontend: "Frontend Development & Product Design", team: "Personal project", duration: "[X] months", platform: "Web" },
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
        heading: "Finding the right mockup was harder than expected",
        body: [
          "Presenting a design should be the simplest step, yet it consistently took the most effort, for the same three reasons.",
        ],
        points: [
          { title: "Overused", text: "The most popular mockups appear everywhere, which makes it difficult for any presentation to feel distinctive.", figure: "copies" },
          { title: "Trial and error", text: "Setting each one up in Photoshop took several minutes, and the result was often unconvincing. A faster process was needed.", figure: "photoshop" },
          { title: "Inconsistent style", text: "Individually, free mockups looked good, but together they lacked a coherent style. Pinterest, by contrast, reflected my taste well.", figure: "puzzle" },
        ],
      },
      {
        id: "idea",
        title: "The idea",
        heading: "A mockup gallery browsed like Pinterest",
        body: [
          "Mockp brings free mockups together in a Pinterest-style gallery. Viewing them side by side makes it clear which ones suit a given style, and any number can be tried until one fits.",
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
        heading: "An integrated editor, designed for a single task",
        body: [
          "Once a design is uploaded, the editor places it while respecting masks, highlights and shadows. The result is as realistic as working in Photoshop, in a matter of seconds.",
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
        heading: "The only requirement: a chroma green area",
        body: [
          "Each mockup marks the area to be replaced in chroma green. The editor detects it automatically, with no selection or masking required.",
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
        heading: "Presenting a design is the simplest step again",
        body: [
          "More than 150 free mockups, each ready in ten seconds, without opening Photoshop or drawing a single mask.",
        ],
        // Tiempo real, sin cifras inventadas: Mockp tarda 10 s; Photoshop, "varios minutos"
        // (palabras de Adrián). Los 240 s de Photoshop solo fijan lo lento que avanza su barra.
        race: {
          fast: { label: "Mockp", seconds: 10, text: "Ready in 10 s" },
          slow: { label: "Photoshop", seconds: 240, text: "Several minutes" },
          caption: "Both timers run in real time from the moment this section comes into view.",
        },
      },
    ],
  },
];

export const posts = allPosts.filter((p) => !p.hidden);

/** El orden del feed: los fijados primero y, después, por fecha. */
export const feedOrder = [...posts].sort(
  (a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.date.localeCompare(a.date),
);

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric" })
    .format(new Date(iso + "T12:00:00"))
    .replace(".", "");
}

/** "Blumna" de "Blumna, interior design e-commerce". */
export const shortTitle = (p: Post) => p.title.split(",")[0];
