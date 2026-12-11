"use client";

import { useEffect, useState } from "react";

const ZONE = "Europe/Madrid";

function read() {
  const now = new Date();
  const time = now.toLocaleTimeString("es-ES", { timeZone: ZONE, hour: "2-digit", minute: "2-digit" });
  const offset = new Intl.DateTimeFormat("en-US", { timeZone: ZONE, timeZoneName: "shortOffset" })
    .formatToParts(now)
    .find((p) => p.type === "timeZoneName")?.value;
  return { time, offset };
}

/** La hora en Valencia, en vivo. El servidor no la pinta: solo guarda el sitio. */
export function LocalTime() {
  const [now, setNow] = useState<ReturnType<typeof read> | null>(null);

  useEffect(() => {
    const tick = () => setNow(read());
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <p className="cs-sign-time" data-on={now ? true : undefined}>
      <span>Valencia, ES</span>
      <span>{now?.time ?? "00:00"}</span>
      <span>{now?.offset ?? "GMT+1"}</span>
    </p>
  );
}
